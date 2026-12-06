import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const DEMO_USER_ID = "citizen-demo-001";
const BUCKET = "complaint-images";
const ALLOWED_CATEGORIES = new Set([
  "Damaged Road / Pothole",
  "Drainage / Sewerage",
  "Garbage / Waste",
  "Streetlight",
  "Water Supply",
  "Other",
]);
const ALLOWED_EXT = new Set(["jpg", "jpeg", "png", "webp"]);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function sanitizeFilename(name: string): string {
  const parts = String(name || "photo.jpg").split(".");
  const rawExt = (parts.length > 1 ? parts.pop() : "jpg")!.toLowerCase();
  const ext = ALLOWED_EXT.has(rawExt) ? rawExt : "jpg";
  const base = parts
    .join(".")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "issue-photo";
  return `${base}.${ext}`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse({ error: "Server configuration missing" }, 500);
  }

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const action = String(body.action || "");

  try {
    if (action === "bootstrap") {
      const [
        { data: profile, error: profErr },
        { data: complaints, error: compErr },
        { count: unreadCount, error: notifErr },
      ] = await Promise.all([
        admin
          .from("profiles")
          .select("*")
          .eq("user_id", DEMO_USER_ID)
          .maybeSingle(),
        admin
          .from("complaints")
          .select("id, complaint_number, category, title, address, status, created_at, is_demo_seed")
          .eq("user_id", DEMO_USER_ID)
          .order("created_at", { ascending: false }),
        admin
          .from("notifications")
          .select("id", { count: "exact", head: true })
          .eq("user_id", DEMO_USER_ID)
          .eq("is_read", false),
      ]);

      if (profErr || compErr || notifErr) {
        return jsonResponse(
          { error: profErr?.message || compErr?.message || notifErr?.message },
          500,
        );
      }

      const list = complaints || [];
      const resolvedCount = list.filter((c) => c.status === "Resolved").length;
      const openCount = list.filter(
        (c) => c.status !== "Resolved" && c.status !== "Rejected",
      ).length;

      return jsonResponse({
        profile,
        summary: {
          openCount,
          resolvedCount,
          totalCount: list.length,
        },
        recentComplaints: list.slice(0, 2),
        unreadNotificationsCount: unreadCount ?? 0,
      });
    }

    if (action === "list_complaints") {
      const statusFilter = typeof body.statusFilter === "string" ? body.statusFilter : "All";
      let query = admin
        .from("complaints")
        .select("*")
        .eq("user_id", DEMO_USER_ID)
        .order("created_at", { ascending: false });

      if (statusFilter && statusFilter !== "All") {
        query = query.eq("status", statusFilter);
      }

      const { data: complaints, error: compErr } = await query;
      if (compErr) return jsonResponse({ error: compErr.message }, 500);

      const ids = (complaints || []).map((c) => c.id);
      const photosByComplaint: Record<string, string> = {};

      if (ids.length > 0) {
        const { data: photos } = await admin
          .from("complaint_photos")
          .select("complaint_id, storage_path, photo_type, created_at")
          .in("complaint_id", ids)
          .eq("photo_type", "before")
          .order("created_at", { ascending: true });

        const firstPhotoPerComplaint: Record<string, string> = {};
        for (const p of photos || []) {
          if (!firstPhotoPerComplaint[p.complaint_id]) {
            firstPhotoPerComplaint[p.complaint_id] = p.storage_path;
          }
        }

        const paths = Object.values(firstPhotoPerComplaint);
        if (paths.length > 0) {
          const { data: signedList } = await admin.storage
            .from(BUCKET)
            .createSignedUrls(paths, 3600);
          const urlMap = new Map<string, string>();
          for (const item of signedList || []) {
            if (item.path && item.signedUrl) {
              urlMap.set(item.path, item.signedUrl);
            }
          }
          for (const [cid, path] of Object.entries(firstPhotoPerComplaint)) {
            const url = urlMap.get(path);
            if (url) photosByComplaint[cid] = url;
          }
        }
      }

      const enriched = (complaints || []).map((c) => ({
        ...c,
        thumbnailUrl: photosByComplaint[c.id] || null,
      }));

      return jsonResponse({ complaints: enriched });
    }

    if (action === "get_complaint") {
      const id = String(body.id || "").trim();
      if (!id) return jsonResponse({ error: "Missing complaint id" }, 400);

      const { data: complaint, error: compErr } = await admin
        .from("complaints")
        .select("*")
        .eq("id", id)
        .eq("user_id", DEMO_USER_ID)
        .maybeSingle();

      if (compErr) return jsonResponse({ error: compErr.message }, 500);
      if (!complaint) return jsonResponse({ error: "Complaint not found" }, 404);

      const [{ data: photos, error: photoErr }, { data: history, error: histErr }] =
        await Promise.all([
          admin
            .from("complaint_photos")
            .select("*")
            .eq("complaint_id", id)
            .order("created_at", { ascending: true }),
          admin
            .from("complaint_status_history")
            .select("*")
            .eq("complaint_id", id)
            .order("created_at", { ascending: true }),
        ]);

      if (photoErr || histErr) {
        return jsonResponse({ error: photoErr?.message || histErr?.message }, 500);
      }

      const paths = (photos || []).map((p) => p.storage_path).filter(Boolean);
      const signedMap = new Map<string, string>();
      if (paths.length > 0) {
        const { data: signedList } = await admin.storage
          .from(BUCKET)
          .createSignedUrls(paths, 3600);
        for (const item of signedList || []) {
          if (item.path && item.signedUrl) signedMap.set(item.path, item.signedUrl);
        }
      }

      const enrichedPhotos = (photos || []).map((p) => ({
        ...p,
        signedUrl: signedMap.get(p.storage_path) || null,
      }));

      return jsonResponse({
        complaint,
        photos: enrichedPhotos,
        statusHistory: history || [],
      });
    }

    if (action === "prepare_upload") {
      const files = Array.isArray(body.files) ? body.files : [];
      if (files.length === 0 || files.length > 4) {
        return jsonResponse({ error: "Provide between 1 and 4 files" }, 400);
      }

      const complaintId = crypto.randomUUID();
      const uploads = [];

      for (let i = 0; i < files.length; i++) {
        const f = files[i] as Record<string, unknown>;
        const safeName = sanitizeFilename(String(f.filename || `photo-${i + 1}.jpg`));
        const path = `complaints/${complaintId}/before/${Date.now()}-${i + 1}-${safeName}`;
        const { data, error } = await admin.storage
          .from(BUCKET)
          .createSignedUploadUrl(path);

        if (error || !data) {
          return jsonResponse({ error: error?.message || "Failed to prepare upload" }, 500);
        }
        uploads.push({
          path: data.path,
          token: data.token,
          signedUrl: data.signedUrl,
        });
      }

      return jsonResponse({ complaintId, uploads });
    }

    if (action === "cleanup_uploads") {
      const rawPaths = Array.isArray(body.paths)
        ? body.paths.map((p) => String(p)).filter((p) => p.startsWith("complaints/"))
        : [];
      if (rawPaths.length === 0) return jsonResponse({ cleaned: 0 });

      const { data: existingPhotos } = await admin
        .from("complaint_photos")
        .select("storage_path")
        .in("storage_path", rawPaths);
      const linked = new Set((existingPhotos || []).map((p) => p.storage_path));
      const orphanPaths = rawPaths.filter((p) => !linked.has(p));

      if (orphanPaths.length > 0) {
        await admin.storage.from(BUCKET).remove(orphanPaths);
      }
      return jsonResponse({ cleaned: orphanPaths.length });
    }

    if (action === "create_complaint") {
      const complaintId =
        typeof body.complaintId === "string" && body.complaintId.trim()
          ? body.complaintId.trim()
          : crypto.randomUUID();
      const category = String(body.category || "").trim();
      const title = String(body.title || "").trim();
      const description = String(body.description || "").trim();
      const address = String(body.address || "").trim();
      const landmark = typeof body.landmark === "string" ? body.landmark.trim() : null;
      const latitude = body.latitude !== null && body.latitude !== undefined ? Number(body.latitude) : null;
      const longitude = body.longitude !== null && body.longitude !== undefined ? Number(body.longitude) : null;
      const uploadedPhotos = Array.isArray(body.uploadedPhotos) ? body.uploadedPhotos : [];

      if (!ALLOWED_CATEGORIES.has(category)) {
        return jsonResponse({ error: "Please choose a valid issue category." }, 400);
      }
      if (title.length < 3 || title.length > 140) {
        return jsonResponse({ error: "Issue title must be between 3 and 140 characters." }, 400);
      }
      if (description.length < 10 || description.length > 2000) {
        return jsonResponse({ error: "Description must be between 10 and 2000 characters." }, 400);
      }
      if (address.length < 3 || address.length > 300) {
        return jsonResponse({ error: "Please confirm a valid location address." }, 400);
      }

      const { data: inserted, error: insErr } = await admin
        .from("complaints")
        .insert({
          id: complaintId,
          user_id: DEMO_USER_ID,
          category,
          title,
          description,
          address,
          landmark: landmark || null,
          latitude: Number.isFinite(latitude) ? latitude : null,
          longitude: Number.isFinite(longitude) ? longitude : null,
          status: "Submitted",
          is_demo_seed: false,
        })
        .select("*")
        .single();

      if (insErr || !inserted) {
        return jsonResponse({ error: insErr?.message || "Failed to save complaint" }, 500);
      }

      try {
        if (uploadedPhotos.length > 0) {
          const photoRows = uploadedPhotos.map((p: Record<string, unknown>, idx: number) => ({
            complaint_id: inserted.id,
            storage_path: String(p.storage_path),
            photo_type: "before",
            caption: typeof p.caption === "string" && p.caption.trim()
              ? p.caption.trim()
              : `${title} · Photo ${idx + 1}`,
          }));
          const { error: photoErr } = await admin.from("complaint_photos").insert(photoRows);
          if (photoErr) throw photoErr;
        }

        const { error: histErr } = await admin.from("complaint_status_history").insert({
          complaint_id: inserted.id,
          status: "Submitted",
          description: "Complaint received and logged for review.",
        });
        if (histErr) throw histErr;

        const { error: notifErr } = await admin.from("notifications").insert({
          user_id: DEMO_USER_ID,
          complaint_id: inserted.id,
          title: "Complaint Received",
          message: `Your complaint ${inserted.complaint_number} (${title}) has been submitted successfully.`,
          is_read: false,
        });
        if (notifErr) throw notifErr;
      } catch (err) {
        await admin.from("complaints").delete().eq("id", inserted.id);
        const paths = uploadedPhotos
          .map((p: Record<string, unknown>) => String(p.storage_path || ""))
          .filter((p: string) => p.startsWith(`complaints/${inserted.id}/`));
        if (paths.length > 0) {
          await admin.storage.from(BUCKET).remove(paths);
        }
        return jsonResponse(
          { error: err instanceof Error ? err.message : "Failed to complete submission" },
          500,
        );
      }

      return jsonResponse({ complaint: inserted }, 201);
    }

    if (action === "list_notifications") {
      const { data: notifications, error } = await admin
        .from("notifications")
        .select("*")
        .eq("user_id", DEMO_USER_ID)
        .order("created_at", { ascending: false });

      if (error) return jsonResponse({ error: error.message }, 500);
      return jsonResponse({ notifications: notifications || [] });
    }

    if (action === "mark_notification_read") {
      const id = String(body.id || "").trim();
      if (!id) return jsonResponse({ error: "Missing notification id" }, 400);
      const { data, error } = await admin
        .from("notifications")
        .update({ is_read: true })
        .eq("id", id)
        .eq("user_id", DEMO_USER_ID)
        .select("*")
        .maybeSingle();

      if (error) return jsonResponse({ error: error.message }, 500);
      return jsonResponse({ notification: data });
    }

    if (action === "mark_all_notifications_read") {
      const { error } = await admin
        .from("notifications")
        .update({ is_read: true })
        .eq("user_id", DEMO_USER_ID)
        .eq("is_read", false);

      if (error) return jsonResponse({ error: error.message }, 500);
      return jsonResponse({ ok: true });
    }

    if (action === "get_profile") {
      const { data, error } = await admin
        .from("profiles")
        .select("*")
        .eq("user_id", DEMO_USER_ID)
        .maybeSingle();
      if (error) return jsonResponse({ error: error.message }, 500);
      return jsonResponse({ profile: data });
    }

    if (action === "update_language") {
      const lang = body.preferred_language === "ur" ? "ur" : "en";
      const { data, error } = await admin
        .from("profiles")
        .update({ preferred_language: lang })
        .eq("user_id", DEMO_USER_ID)
        .select("*")
        .maybeSingle();

      if (error) return jsonResponse({ error: error.message }, 500);
      return jsonResponse({ profile: data });
    }

    return jsonResponse({ error: `Unknown action: ${action}` }, 400);
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : "Unexpected server error" },
      500,
    );
  }
});
