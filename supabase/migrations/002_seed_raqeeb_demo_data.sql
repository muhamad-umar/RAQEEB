-- Idempotent demo profile & sample complaints (non-destructive)
INSERT INTO public.profiles (user_id, full_name, email, phone_masked, preferred_language)
VALUES (
  'citizen-demo-001',
  'Muhammad Umar',
  'citizen@raqeeb.demo',
  '+92 3XX •••• 123',
  'en'
)
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.complaints (
  id, complaint_number, user_id, category, title, description,
  address, landmark, latitude, longitude, status, resolution_note, resolved_at, is_demo_seed, created_at, updated_at
)
VALUES
(
  '11111111-1111-4111-8111-111111110125',
  'RQ-2026-00125',
  'citizen-demo-001',
  'Damaged Road / Pothole',
  'Deep Pothole on Main Boulevard',
  'A deep pothole near the main bus stop is making it unsafe for vehicles and pedestrians.',
  'Main Boulevard, Faisalabad',
  'Near the main bus stop',
  31.418000,
  73.079000,
  'Under Review',
  NULL,
  NULL,
  true,
  '2026-12-02T05:15:00Z',
  '2026-12-02T06:00:00Z'
),
(
  '11111111-1111-4111-8111-111111110124',
  'RQ-2026-00124',
  'citizen-demo-001',
  'Drainage / Sewerage',
  'Blocked Open Drain on Canal Road',
  'Stormwater drain is clogged with debris, causing stagnant water to spill onto the pedestrian lane.',
  'Canal Road, Sector B, Faisalabad',
  'Opposite City School gate',
  31.425400,
  73.091200,
  'In Progress',
  NULL,
  NULL,
  true,
  '2026-11-29T09:20:00Z',
  '2026-12-03T04:30:00Z'
),
(
  '11111111-1111-4111-8111-111111110118',
  'RQ-2026-00118',
  'citizen-demo-001',
  'Streetlight',
  'Non-Functional Street Light',
  'Two consecutive street light poles near the park entrance have been completely dark at night.',
  'People’s Colony, Faisalabad',
  'Block D Park Gate',
  31.409800,
  73.104500,
  'Resolved',
  'Damaged LED luminaire and feeder cable replaced and verified operational after dusk.',
  '2026-11-30T11:00:00Z',
  true,
  '2026-11-28T04:30:00Z',
  '2026-11-30T11:00:00Z'
),
(
  '11111111-1111-4111-8111-111111110112',
  'RQ-2026-00112',
  'citizen-demo-001',
  'Garbage / Waste',
  'Overflowing Neighbourhood Waste Bin',
  'Municipal waste container has not been emptied for three days and waste is spreading onto the roadside.',
  'Jinnah Colony, Faisalabad',
  'Near Market Chowk',
  31.421100,
  73.068400,
  'Submitted',
  NULL,
  NULL,
  true,
  '2026-11-25T06:10:00Z',
  '2026-11-25T06:10:00Z'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.complaint_photos (id, complaint_id, storage_path, photo_type, caption, created_at)
VALUES
(
  '22222222-2222-4222-8222-222222220125',
  '11111111-1111-4111-8111-111111110125',
  'complaints/11111111-1111-4111-8111-111111110125/before/pothole-before.png',
  'before',
  'Pothole on Main Boulevard',
  '2026-12-02T05:15:00Z'
),
(
  '22222222-2222-4222-8222-222222220124',
  '11111111-1111-4111-8111-111111110124',
  'complaints/11111111-1111-4111-8111-111111110124/before/drain-before.png',
  'before',
  'Blocked drain on Canal Road',
  '2026-11-29T09:20:00Z'
),
(
  '22222222-2222-4222-8222-222222220118',
  '11111111-1111-4111-8111-111111110118',
  'complaints/11111111-1111-4111-8111-111111110118/before/streetlight-before.png',
  'before',
  'Street light pole dark at night',
  '2026-11-28T04:30:00Z'
),
(
  '33333333-3333-4333-8333-333333330118',
  '11111111-1111-4111-8111-111111110118',
  'complaints/11111111-1111-4111-8111-111111110118/after/streetlight-after.png',
  'after',
  'Street light repaired and illuminated',
  '2026-11-30T11:00:00Z'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.complaint_status_history (id, complaint_id, status, description, created_at)
VALUES
('44444444-4444-4444-8444-444444440101', '11111111-1111-4111-8111-111111110125', 'Submitted', 'Complaint received and logged for review.', '2026-12-02T05:15:00Z'),
('44444444-4444-4444-8444-444444440102', '11111111-1111-4111-8111-111111110125', 'Under Review', 'Road maintenance desk is reviewing the submitted location and photo.', '2026-12-02T06:00:00Z'),
('44444444-4444-4444-8444-444444440201', '11111111-1111-4111-8111-111111110124', 'Submitted', 'Complaint received and logged for review.', '2026-11-29T09:20:00Z'),
('44444444-4444-4444-8444-444444440202', '11111111-1111-4111-8111-111111110124', 'Under Review', 'Complaint is being checked by municipal drainage team.', '2026-11-30T04:15:00Z'),
('44444444-4444-4444-8444-444444440203', '11111111-1111-4111-8111-111111110124', 'Verified', 'Field inspector verified the blockage on Canal Road.', '2026-12-01T07:00:00Z'),
('44444444-4444-4444-8444-444444440204', '11111111-1111-4111-8111-111111110124', 'In Progress', 'Desilting crew deployed to clear the drain.', '2026-12-03T04:30:00Z'),
('44444444-4444-4444-8444-444444440301', '11111111-1111-4111-8111-111111110118', 'Submitted', 'Complaint received and logged for review.', '2026-11-28T04:30:00Z'),
('44444444-4444-4444-8444-444444440302', '11111111-1111-4111-8111-111111110118', 'Under Review', 'Electrical wing reviewed street light outage report.', '2026-11-28T07:45:00Z'),
('44444444-4444-4444-8444-444444440303', '11111111-1111-4111-8111-111111110118', 'Verified', 'Faulty fixture confirmed at Block D Park Gate.', '2026-11-29T05:00:00Z'),
('44444444-4444-4444-8444-444444440304', '11111111-1111-4111-8111-111111110118', 'In Progress', 'Technician dispatched with replacement LED luminaire.', '2026-11-29T09:15:00Z'),
('44444444-4444-4444-8444-444444440305', '11111111-1111-4111-8111-111111110118', 'Resolved', 'Street light repaired and after-photo evidence uploaded.', '2026-11-30T11:00:00Z'),
('44444444-4444-4444-8444-444444440401', '11111111-1111-4111-8111-111111110112', 'Submitted', 'Complaint received and logged for review.', '2026-11-25T06:10:00Z')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.notifications (id, user_id, complaint_id, title, message, is_read, created_at)
VALUES
(
  '55555555-5555-4555-8555-555555550101',
  'citizen-demo-001',
  '11111111-1111-4111-8111-111111110124',
  'Complaint Status Updated',
  'Your complaint RQ-2026-00124 is now In Progress.',
  false,
  '2026-12-03T04:30:00Z'
),
(
  '55555555-5555-4555-8555-555555550102',
  'citizen-demo-001',
  '11111111-1111-4111-8111-111111110125',
  'Complaint Received',
  'Your damaged road complaint RQ-2026-00125 has been submitted successfully.',
  true,
  '2026-12-02T05:15:00Z'
),
(
  '55555555-5555-4555-8555-555555550103',
  'citizen-demo-001',
  '11111111-1111-4111-8111-111111110118',
  'Issue Resolved',
  'Your reported issue RQ-2026-00118 has been marked as resolved.',
  false,
  '2026-11-30T11:00:00Z'
)
ON CONFLICT (id) DO NOTHING;
