-- Laporan untuk publik (ADR-02, RULE-10): tanpa nama, WhatsApp, keterangan, lokasi, balasan, ringkasan AI.
-- `bernama` hanya menandai pelapor anonim atau bernama, tanpa namanya.
-- View berjalan dengan hak pemilik (bukan security_invoker), jadi publik membaca kolom ini tanpa membuka tabel laporan.
create view v_laporan_publik as
select
  tiket,
  desa_id,
  proyek_id,
  kategori,
  status,
  diterima_pada,
  ditinjau_pada,
  ditanggapi_pada,
  selesai_pada,
  nama is not null as bernama
from laporan;

grant select on v_laporan_publik to anon, authenticated;
