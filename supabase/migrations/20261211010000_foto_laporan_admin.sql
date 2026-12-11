-- Admin desa membaca foto laporan desanya sendiri di bucket privat foto-laporan lewat sesinya (FR-17, ADR-09, DEC-31).
-- Dipakai untuk membuat signed URL di detail laporan admin; lacak tiket publik tetap lewat service role (ADR-02).

create policy admin_baca_foto_laporan on storage.objects for select to authenticated
  using (
    bucket_id = 'foto-laporan'
    and exists (
      select 1 from public.foto f join public.laporan l on l.id = f.laporan_id
      where f.path = storage.objects.name and l.desa_id = public.desa_admin()
    )
  );
