alter table public.videos add column category text not null default 'dugun' check (category in ('dugun','nisan'));
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('clips','clips',false,52428800,array['video/mp4']);
create policy clips_staff on storage.objects for all to authenticated
using (bucket_id='clips' and public.is_admin_or_editor())
with check (bucket_id='clips' and public.is_admin_or_editor() and name ~ '^[a-f0-9-]{36}\.mp4$');
create policy clips_play on storage.objects for select to anon,authenticated
using (bucket_id='clips' and exists (select 1 from public.videos v where v.is_active and v.video_url='/klip-dosya/' || storage.objects.name));
