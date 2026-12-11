-- Admin desa mengunggah foto progres ke bucket publik foto-progres lewat sesinya sendiri (FR-15, ADR-02, DEC-28).
-- Path: <proyek_id>/<nama berkas>; folder pertama harus proyek milik desa admin (RULE-11).
-- Hapus diizinkan dengan syarat sama, untuk membersihkan unggahan bila simpan progres gagal.

create policy admin_unggah_progres on storage.objects for insert to authenticated
  with check (
    bucket_id = 'foto-progres'
    and exists (select 1 from public.proyek p where p.id::text = (storage.foldername(name))[1] and p.desa_id = public.desa_admin())
  );

create policy admin_hapus_progres on storage.objects for delete to authenticated
  using (
    bucket_id = 'foto-progres'
    and exists (select 1 from public.proyek p where p.id::text = (storage.foldername(name))[1] and p.desa_id = public.desa_admin())
  );
