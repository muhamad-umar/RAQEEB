import { invokeRaqeebApi, STORAGE_BUCKET, supabase } from './supabase';

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateImageFile(file, isUrdu = false) {
  if (!file) {
    return isUrdu ? 'کوئی فائل منتخب نہیں کی گئی۔' : 'No file selected.';
  }
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return isUrdu
      ? `"${file.name}" صرف JPG، PNG یا WebP تصویر ہونی چاہیے۔`
      : `"${file.name}" must be a JPG, PNG, or WebP image.`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return isUrdu
      ? `"${file.name}" کی فائل 5 MB کی حد سے بڑی ہے۔`
      : `"${file.name}" exceeds the 5 MB size limit.`;
  }
  return null;
}

/**
 * Prepares signed upload URLs via raqeeb-api and uploads files to the private
 * `complaint-images` bucket using the Supabase Storage SDK.
 * Cleans up partial uploads automatically if any file fails.
 */
export async function uploadComplaintPhotos(files, title) {
  if (!files || files.length === 0) {
    return { complaintId: null, uploadedPhotos: [] };
  }

  const fileInputs = files.map((item) => ({
    filename: item.file.name,
    contentType: item.file.type,
  }));

  const { complaintId, uploads } = await invokeRaqeebApi('prepare_upload', {
    files: fileInputs,
  });

  const uploadedPaths = [];
  const uploadedPhotos = [];

  try {
    for (let i = 0; i < files.length; i++) {
      const target = uploads[i];
      const fileObj = files[i].file;

      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .uploadToSignedUrl(target.path, target.token, fileObj, {
          contentType: fileObj.type,
        });

      if (error) {
        throw new Error(`Failed to upload "${fileObj.name}": ${error.message}`);
      }

      uploadedPaths.push(target.path);
      uploadedPhotos.push({
        storage_path: target.path,
        caption: `${title || 'Issue'} · Photo ${i + 1}`,
      });
    }

    return { complaintId, uploadedPhotos };
  } catch (err) {
    if (uploadedPaths.length > 0) {
      try {
        await invokeRaqeebApi('cleanup_uploads', { paths: uploadedPaths });
      } catch {
        // best-effort cleanup
      }
    }
    throw err;
  }
}

export async function cleanupComplaintUploads(paths) {
  if (!paths || paths.length === 0) return;
  await invokeRaqeebApi('cleanup_uploads', { paths });
}
