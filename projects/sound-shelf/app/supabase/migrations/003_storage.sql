-- SoundShelf: Storage buckets for audio files
-- 003_storage.sql

-- Create the sounds storage bucket (public read, no auth required for CC0 audio)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'sounds',
  'sounds',
  true,
  10485760, -- 10MB max per file
  array['audio/mpeg', 'audio/ogg', 'audio/wav', 'audio/webm']
)
on conflict (id) do nothing;

-- Public read for all audio files
create policy "Public read access to sounds"
  on storage.objects for select
  using (bucket_id = 'sounds');

-- No upload/delete from client (sounds are managed server-side only)
