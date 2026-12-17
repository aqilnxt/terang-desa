-- Seed data fiktif (00-INVENTORY §C). Tanggal relatif ke hari seed dijalankan (TDD ADR-06):
-- "hari ini" di sampel = 8 Des 2026, jadi tanggal sampel X ditulis sebagai hari_ini + (X - 8 Des).
-- Akun login dibuat terpisah oleh scripts/seed-akun.mjs (kata sandi dari .env.local).

set session_replication_role = replica; -- seed tidak menulis jejak lewat trigger

insert into bidang (id, nama) values
  (1, 'Penyelenggaraan Pemerintahan Desa'),
  (2, 'Pelaksanaan Pembangunan Desa'),
  (3, 'Pembinaan Kemasyarakatan'),
  (4, 'Pemberdayaan Masyarakat'),
  (5, 'Penanggulangan Bencana, Darurat & Mendesak');

create function pg_temp.hari(selisih int) returns date
language sql as $$ select (now() at time zone 'Asia/Jakarta')::date + selisih $$;

create function pg_temp.waktu(selisih int, jam time default '09:00') returns timestamptz
language sql as $$ select (pg_temp.hari(selisih) + jam) at time zone 'Asia/Jakarta' $$;

create function pg_temp.pos(p_apbdes uuid, p_bidang int, p_nama text, p_ket text, p_anggaran bigint, p_realisasi bigint)
returns uuid language sql as $$
  insert into pos_anggaran (apbdes_id, bidang_id, nama, keterangan, anggaran, realisasi)
  values (p_apbdes, p_bidang, p_nama, p_ket, p_anggaran, p_realisasi) returning id
$$;

-- proyek + pos terhubung + satu entri progres berfoto (foto null = proyek tanpa foto)
create function pg_temp.proyek(
  p_desa uuid, p_apbdes uuid, p_bidang int, p_nama text, p_lokasi text, p_lat numeric, p_lng numeric,
  p_anggaran bigint, p_realisasi bigint, p_mulai int, p_target int, p_pelaksana text, p_kode text,
  p_progres int, p_update int, p_foto text, p_catatan text, p_oleh text
) returns uuid language plpgsql as $$
declare
  v_pos uuid;
  v_proyek uuid;
  v_progres uuid;
begin
  v_pos := pg_temp.pos(p_apbdes, p_bidang, p_nama, 'Proyek · ' || p_lokasi, p_anggaran, p_realisasi);
  insert into proyek (desa_id, pos_id, nama, lokasi, lat, lng, tanggal_mulai, target_selesai, pelaksana, kode_papan, sumber_dana, progres, update_terakhir)
  values (p_desa, v_pos, p_nama, p_lokasi, p_lat, p_lng, pg_temp.hari(p_mulai), pg_temp.hari(p_target), p_pelaksana, p_kode,
          'Dana Desa ' || extract(year from now() at time zone 'Asia/Jakarta'), p_progres, pg_temp.waktu(p_update, '14:12'))
  returning id into v_proyek;
  insert into progres (proyek_id, progres, catatan, oleh_nama, dibuat_pada)
  values (v_proyek, p_progres, p_catatan, p_oleh, pg_temp.waktu(p_update, '14:12'))
  returning id into v_progres;
  if p_foto is not null then
    insert into foto (progres_id, path, mime, ukuran) values (v_progres, p_foto, 'image/jpeg', 200000);
  end if;
  return v_proyek;
end;
$$;

do $$
declare
  tahun int := extract(year from now() at time zone 'Asia/Jakarta');
  w uuid;
  d_mj uuid; d_sm uuid; d_sl uuid;
  a_mj uuid; a_sm uuid; a_sl uuid;
  p_rabat uuid; p_talud uuid; p_posyandu uuid; p_lampu uuid; p_umkm uuid;
  p_jalan uuid; p_sumur uuid; p_kopi uuid;
  p_jembatan uuid; p_drainase uuid; p_paud uuid; p_organik uuid;
  g uuid;
  l uuid;
begin
  insert into wilayah (nama, kabupaten) values ('Kecamatan Mekarsari', 'Kabupaten fiktif') returning id into w;

  insert into desa (wilayah_id, nama, slug, inisial, lat, lng) values (w, 'Mekarjaya', 'mekarjaya', 'MJ', -7.0405, 110.4262) returning id into d_mj;
  insert into desa (wilayah_id, nama, slug, inisial, lat, lng) values (w, 'Sukamaju', 'sukamaju', 'SM', -7.0512, 110.4381) returning id into d_sm;
  insert into desa (wilayah_id, nama, slug, inisial, lat, lng) values (w, 'Sidoluhur', 'sidoluhur', 'SL', -7.0633, 110.4497) returning id into d_sl;

  insert into apbdes (desa_id, tahun, pendapatan) values (d_mj, tahun, 1120000000) returning id into a_mj;
  insert into apbdes (desa_id, tahun, pendapatan) values (d_sm, tahun, 1342500000) returning id into a_sm;
  insert into apbdes (desa_id, tahun, pendapatan) values (d_sl, tahun, 990000000) returning id into a_sl;

  -- ===== Sukamaju: belanja 1.318.000.000, realisasi 843.600.000 (64%), skor 90/60/66 → 72, alarm 2 =====
  perform pg_temp.pos(a_sm, 1, 'Penghasilan tetap dan operasional pemerintahan', 'Siltap, tunjangan, dan operasional kantor desa', 412000000, 301400000);
  p_rabat := pg_temp.proyek(d_sm, a_sm, 2, 'Rabat beton jalan RT 03', 'Dusun Krajan, RT 03/RW 01', -7.0518, 110.4372,
    185000000, 157250000, -98, -8, 'TPK Desa Sukamaju', 'RBT-03', 25, -10, 'rabat-sesudah.jpg',
    'Material semen datang terlambat, pengerjaan dilanjutkan Desember.', 'Sudarto, Sekretaris Desa');
  p_talud := pg_temp.proyek(d_sm, a_sm, 2, 'Talud saluran irigasi', 'Dusun Krajan', -7.0499, 110.4395,
    92000000, 92000000, -150, -84, 'TPK Desa Sukamaju', 'TLD-01', 100, -84, 'talud.jpg',
    'Talud selesai dan sudah dialiri air.', 'Sudarto, Sekretaris Desa');
  p_posyandu := pg_temp.proyek(d_sm, a_sm, 2, 'Renovasi Posyandu Melati', 'Dusun Sidomulyo', -7.0541, 110.4410,
    64000000, 38400000, -60, 12, 'TPK Desa Sukamaju', 'PSY-01', 55, -13, 'posyandu.jpg',
    'Atap dan lantai ruang timbang selesai, tinggal pengecatan.', 'Sudarto, Sekretaris Desa');
  p_lampu := pg_temp.proyek(d_sm, a_sm, 2, 'Lampu jalan tenaga surya (24 titik)', 'Jalan poros desa', -7.0526, 110.4352,
    48000000, 43200000, -68, 2, 'TPK Desa Sukamaju', 'LJS-24', 40, -43, 'lampu.jpg',
    '10 dari 24 tiang terpasang.', 'Sudarto, Sekretaris Desa');
  perform pg_temp.pos(a_sm, 2, 'Pos non-proyek lainnya', 'Honor, ATK, dan operasional kegiatan', 197000000, 42050000);
  perform pg_temp.pos(a_sm, 3, 'Kegiatan pembinaan kemasyarakatan', 'Kegiatan RT/RW, keagamaan, dan kepemudaan', 96000000, 58200000);
  -- pelaksana kosong: satu-satunya isian tidak lengkap di Sukamaju (kelengkapan 9/10 = 90)
  p_umkm := pg_temp.proyek(d_sm, a_sm, 4, 'Pelatihan UMKM olahan singkong', 'Balai Desa', -7.0507, 110.4387,
    22500000, 6750000, -30, 38, null, 'UMK-01', 30, -6, 'umkm.jpg',
    'Sesi kedua pelatihan pengemasan keripik singkong.', 'Sudarto, Sekretaris Desa');
  perform pg_temp.pos(a_sm, 4, 'Pos non-proyek lainnya', 'Insentif kader, BUMDes, dan pelatihan lain', 125500000, 75850000);
  perform pg_temp.pos(a_sm, 5, 'Dana darurat dan mendesak', 'Penanganan bencana dan keadaan mendesak', 76000000, 28500000);

  -- riwayat progres Rabat beton: foto awal (slider "Sebelum") + progres 10%
  insert into progres (proyek_id, progres, catatan, oleh_nama, dibuat_pada)
  values (p_rabat, 0, 'Kondisi awal jalan sebelum pengerjaan.', 'Sudarto, Sekretaris Desa', pg_temp.waktu(-98)) returning id into g;
  insert into foto (progres_id, path, mime, ukuran) values (g, 'rabat-sebelum.jpg', 'image/jpeg', 199396);
  insert into progres (proyek_id, progres, catatan, oleh_nama, dibuat_pada)
  values (p_rabat, 10, 'Pengerjaan dimulai di ujung timur jalan RT 03.', 'Sudarto, Sekretaris Desa', pg_temp.waktu(-67)) returning id into g;
  insert into foto (progres_id, path, mime, ukuran) values (g, 'rabat-sebelum.jpg', 'image/jpeg', 199396);

  -- ===== Mekarjaya: belanja 1.104.000.000, realisasi 785.000.000 (71%), skor 100/100/66 → 88, alarm 0 =====
  perform pg_temp.pos(a_mj, 1, 'Penghasilan tetap dan operasional pemerintahan', 'Siltap, tunjangan, dan operasional kantor desa', 380000000, 290000000);
  p_jalan := pg_temp.proyek(d_mj, a_mj, 2, 'Pengaspalan jalan Dusun Cikadu', 'Dusun Cikadu', -7.0398, 110.4251,
    260000000, 208000000, -90, 20, 'TPK Desa Mekarjaya', 'ASP-01', 80, -4, 'jalan-aspal.jpg',
    'Lapisan aspal kedua selesai 600 m.', 'Wahyuni, Sekretaris Desa');
  p_sumur := pg_temp.proyek(d_mj, a_mj, 2, 'Sumur bor air bersih RW 02', 'RW 02', -7.0417, 110.4279,
    90000000, 63000000, -70, 25, 'TPK Desa Mekarjaya', 'SMB-02', 70, -9, 'sumur.jpg',
    'Pengeboran selesai, pemasangan pipa distribusi berjalan.', 'Wahyuni, Sekretaris Desa');
  perform pg_temp.pos(a_mj, 2, 'Pos non-proyek lainnya', 'Honor, ATK, dan operasional kegiatan', 120000000, 70000000);
  perform pg_temp.pos(a_mj, 3, 'Kegiatan pembinaan kemasyarakatan', 'Kegiatan RT/RW, keagamaan, dan kepemudaan', 74000000, 50000000);
  p_kopi := pg_temp.proyek(d_mj, a_mj, 4, 'Pelatihan pengolahan kopi', 'Balai Desa Mekarjaya', -7.0409, 110.4266,
    40000000, 22000000, -40, 30, 'Kelompok Tani Mekar', 'KOP-01', 55, -2, 'kopi.jpg',
    'Praktik penjemuran dan sangrai kopi.', 'Wahyuni, Sekretaris Desa');
  perform pg_temp.pos(a_mj, 4, 'Pos non-proyek lainnya', 'Insentif kader dan BUMDes', 80000000, 50000000);
  perform pg_temp.pos(a_mj, 5, 'Dana darurat dan mendesak', 'Penanganan bencana dan keadaan mendesak', 60000000, 32000000);

  -- ===== Sidoluhur: belanja 987.500.000, realisasi 485.000.000 (49%), skor 80/50/33 → 54, alarm 3 =====
  perform pg_temp.pos(a_sl, 1, 'Penghasilan tetap dan operasional pemerintahan', 'Siltap, tunjangan, dan operasional kantor desa', 300000000, 120000000);
  perform pg_temp.pos(a_sl, 1, 'Operasional BPD', null, 20000000, 10000000); -- keterangan kosong: tidak lengkap
  p_jembatan := pg_temp.proyek(d_sl, a_sl, 2, 'Jembatan penghubung Dusun Kalisari', 'Dusun Kalisari', -7.0641, 110.4482,
    220000000, 176000000, -80, 20, 'TPK Desa Sidoluhur', 'JBT-01', 30, -12, 'jembatan.jpg',
    'Pondasi sisi barat selesai.', 'Bambang Riyanto, Kaur Perencanaan');
  p_drainase := pg_temp.proyek(d_sl, a_sl, 2, 'Drainase jalan desa', 'Jalan desa Sidoluhur', -7.0622, 110.4510,
    110000000, 66000000, -75, 15, 'TPK Desa Sidoluhur', 'DRN-01', 20, -45, 'drainase.jpg',
    'Galian saluran 200 m.', 'Bambang Riyanto, Kaur Perencanaan');
  -- tanpa foto: tidak lengkap
  p_paud := pg_temp.proyek(d_sl, a_sl, 2, 'Rehab gedung PAUD', 'Dusun Krajan Sidoluhur', -7.0650, 110.4469,
    85000000, 34000000, -60, 30, 'TPK Desa Sidoluhur', 'PAD-01', 25, -38, null,
    'Bongkar atap lama.', 'Bambang Riyanto, Kaur Perencanaan');
  perform pg_temp.pos(a_sl, 2, 'Pos non-proyek lainnya', 'Honor dan operasional kegiatan', 60000000, 20000000);
  perform pg_temp.pos(a_sl, 3, 'Kegiatan pembinaan kemasyarakatan', 'Kegiatan RT/RW dan keagamaan', 70000000, 25000000);
  p_organik := pg_temp.proyek(d_sl, a_sl, 4, 'Pelatihan pertanian organik', 'Balai Desa Sidoluhur', -7.0629, 110.4491,
    30000000, 15000000, -20, 40, 'Kelompok Tani Luhur', 'ORG-01', 50, -5, 'organik.jpg',
    'Praktik membuat pupuk kompos.', 'Bambang Riyanto, Kaur Perencanaan');
  perform pg_temp.pos(a_sl, 4, 'Pos non-proyek lainnya', 'Insentif kader dan BUMDes', 52500000, 9000000);
  perform pg_temp.pos(a_sl, 5, 'Dana darurat dan mendesak', 'Penanganan bencana dan keadaan mendesak', 40000000, 10000000);

  -- ===== laporan warga =====
  insert into laporan (tiket, desa_id, proyek_id, kategori, keterangan, lat, lng, lokasi_label, status, diterima_pada, ditinjau_pada)
  values ('TD-2612-0417', d_sm, p_rabat, 'pekerjaan_mangkrak',
    'Jalan di depan rumah sudah tiga minggu dibiarkan setengah jadi. Besi cor berserakan dan tidak ada pekerja sejak pertengahan November.',
    -7.0518, 110.4372, 'Dusun Krajan, RT 03/RW 01', 'ditinjau', pg_temp.waktu(-6, '08:10'), pg_temp.waktu(-5, '10:00'))
  returning id into l;
  insert into foto (laporan_id, path, mime, ukuran) values (l, 'td-2612-0417-1.jpg', 'image/jpeg', 199396), (l, 'td-2612-0417-2.jpg', 'image/jpeg', 200000);

  insert into laporan (tiket, desa_id, proyek_id, kategori, keterangan, lat, lng, lokasi_label, nama, whatsapp, status,
    diterima_pada, ditinjau_pada, ditanggapi_pada, balasan, dibalas_nama)
  values ('TD-2611-0389', d_sm, p_lampu, 'barang_tidak_sesuai',
    'Beberapa lampu jalan tenaga surya di jalan poros desa tidak menyala sejak dipasang, panelnya terlihat lebih kecil dari yang dijanjikan.',
    -7.0526, 110.4352, 'Jalan poros desa', 'Ratna Sari', '081200000000', 'ditanggapi',
    pg_temp.waktu(-20), pg_temp.waktu(-19), pg_temp.waktu(-7, '09:40'),
    'Terima kasih, kami sudah meminta penyedia memeriksa titik lampu yang mati minggu ini.', 'Sudarto, Sekretaris Desa');

  insert into laporan (tiket, desa_id, proyek_id, kategori, keterangan, lat, lng, lokasi_label, status,
    diterima_pada, ditinjau_pada, ditanggapi_pada, selesai_pada, balasan, dibalas_nama)
  values ('TD-2611-0352', d_sm, p_posyandu, 'lainnya',
    'Atap teras Posyandu Melati bocor saat hujan, mohon dicek sebelum dipakai kegiatan bulan depan.',
    -7.0541, 110.4410, 'Dusun Sidomulyo', 'selesai',
    pg_temp.waktu(-30), pg_temp.waktu(-29), pg_temp.waktu(-25), pg_temp.waktu(-18),
    'Atap teras sudah diperbaiki tukang dan dicek saat hujan.', 'Sudarto, Sekretaris Desa');

  insert into laporan (tiket, desa_id, proyek_id, kategori, keterangan, lat, lng, lokasi_label, status, diterima_pada, ditinjau_pada, ditanggapi_pada, selesai_pada, balasan, dibalas_nama) values
    ('TD-2611-0301', d_mj, p_jalan, 'lainnya', 'Mohon dipasang rambu hati-hati selama pengaspalan karena banyak anak sekolah lewat.', -7.0398, 110.4251, 'Dusun Cikadu', 'selesai',
      pg_temp.waktu(-35), pg_temp.waktu(-34), pg_temp.waktu(-33), pg_temp.waktu(-30), 'Rambu sudah dipasang di dua ujung jalan.', 'Wahyuni, Sekretaris Desa'),
    ('TD-2611-0322', d_mj, p_sumur, 'barang_tidak_sesuai', 'Pipa yang dipasang terlihat lebih tipis dari contoh yang ditunjukkan saat musyawarah.', -7.0417, 110.4279, 'RW 02', 'ditanggapi',
      pg_temp.waktu(-25), pg_temp.waktu(-24), pg_temp.waktu(-22), null, 'Pipa sudah dicek bersama pengawas, ukurannya sesuai RAB. Foto pengecekan ada di riwayat progres.', 'Wahyuni, Sekretaris Desa');
  insert into laporan (tiket, desa_id, proyek_id, kategori, keterangan, lat, lng, lokasi_label, status, diterima_pada) values
    ('TD-2612-0405', d_mj, p_kopi, 'lainnya', 'Apakah pelatihan kopi terbuka untuk warga di luar kelompok tani?', -7.0409, 110.4266, 'Balai Desa Mekarjaya', 'diterima', pg_temp.waktu(-3));

  insert into laporan (tiket, desa_id, proyek_id, kategori, keterangan, lat, lng, lokasi_label, status, diterima_pada, ditinjau_pada, ditanggapi_pada, balasan, dibalas_nama) values
    ('TD-2611-0315', d_sl, p_jembatan, 'pekerjaan_mangkrak', 'Pengerjaan jembatan berhenti sejak hujan besar, material menumpuk di pinggir sungai.', -7.0641, 110.4482, 'Dusun Kalisari', 'ditanggapi',
      pg_temp.waktu(-28), pg_temp.waktu(-27), pg_temp.waktu(-20), 'Pengerjaan dihentikan sementara karena debit sungai tinggi, dilanjutkan saat air surut.', 'Bambang Riyanto, Kaur Perencanaan');
  insert into laporan (tiket, desa_id, proyek_id, kategori, keterangan, lat, lng, lokasi_label, status, diterima_pada, ditinjau_pada) values
    ('TD-2611-0360', d_sl, p_drainase, 'pekerjaan_mangkrak', 'Galian drainase dibiarkan terbuka lebih dari sebulan dan membahayakan pengendara motor.', -7.0622, 110.4510, 'Jalan desa Sidoluhur', 'ditinjau', pg_temp.waktu(-15), pg_temp.waktu(-14));
  insert into laporan (tiket, desa_id, proyek_id, kategori, keterangan, lat, lng, lokasi_label, status, diterima_pada) values
    ('TD-2612-0410', d_sl, p_paud, 'pekerjaan_mangkrak', 'Atap gedung PAUD sudah dibongkar tapi belum ada pekerjaan lanjutan, anak-anak belajar di teras.', -7.0650, 110.4469, 'Dusun Krajan Sidoluhur', 'diterima', pg_temp.waktu(-4));

  -- nomor tiket berikutnya: TD-2612-0418, TD-2611-0390
  insert into nomor_tiket (periode, terakhir) values ('2612', 417), ('2611', 389);

  -- ===== jejak perubahan contoh Sukamaju (00-INVENTORY §C) =====
  insert into jejak (desa_id, waktu, pelaku_nama, pelaku_jabatan, aksi, jenis, objek_tipe, objek_id, objek_nama, nilai_lama, nilai_baru, satuan) values
    (d_sm, pg_temp.waktu(-7, '09:40'), 'Sudarto', 'Sekretaris Desa', 'mengubah status laporan', 'laporan', 'laporan', null, 'TD-2611-0389', 'ditinjau', 'ditanggapi', 'status'),
    (d_sm, pg_temp.waktu(-10, '14:12'), 'Sudarto', 'Sekretaris Desa', 'mengubah realisasi', 'anggaran', 'proyek', p_rabat, 'Rabat beton jalan RT 03', '120000000', '157250000', 'rupiah'),
    (d_sm, pg_temp.waktu(-13, '10:03'), 'Sudarto', 'Sekretaris Desa', 'mengubah progres fisik', 'proyek', 'proyek', p_posyandu, 'Renovasi Posyandu Melati', '40', '55', 'persen'),
    (d_sm, pg_temp.waktu(-18, '16:45'), 'Sudarto', 'Sekretaris Desa', 'mengubah realisasi', 'anggaran', 'bidang', null, 'Pelaksanaan Pembangunan Desa', '318400000', '372900000', 'rupiah'),
    (d_sm, pg_temp.waktu(-43, '09:20'), 'Sudarto', 'Sekretaris Desa', 'mengubah progres fisik', 'proyek', 'proyek', p_lampu, 'Lampu jalan tenaga surya', '25', '40', 'persen'),
    (d_sm, pg_temp.waktu(-10, '13:55'), 'Sudarto', 'Sekretaris Desa', 'mengubah progres fisik', 'proyek', 'proyek', p_rabat, 'Rabat beton jalan RT 03', '20', '25', 'persen'),
    (d_sm, pg_temp.waktu(-6, '11:30'), 'Sudarto', 'Sekretaris Desa', 'mengubah progres fisik', 'proyek', 'proyek', p_umkm, 'Pelatihan UMKM olahan singkong', '15', '30', 'persen'),
    (d_sm, pg_temp.waktu(-18, '15:05'), 'Sudarto', 'Sekretaris Desa', 'mengubah status laporan', 'laporan', 'laporan', null, 'TD-2611-0352', 'ditanggapi', 'selesai', 'status'),
    (d_sm, pg_temp.waktu(-19, '08:30'), 'Sudarto', 'Sekretaris Desa', 'mengubah status laporan', 'laporan', 'laporan', null, 'TD-2611-0389', 'diterima', 'ditinjau', 'status'),
    (d_sm, pg_temp.waktu(-43, '09:15'), 'Sudarto', 'Sekretaris Desa', 'mengubah realisasi', 'anggaran', 'proyek', p_lampu, 'Lampu jalan tenaga surya', '28800000', '43200000', 'rupiah'),
    (d_sm, pg_temp.waktu(-84, '10:20'), 'Sudarto', 'Sekretaris Desa', 'mengubah progres fisik', 'proyek', 'proyek', p_talud, 'Talud saluran irigasi', '80', '100', 'persen');

  -- ===== jejak perubahan Mekarjaya dan Sidoluhur (nilai akhir = data proyek di atas) =====
  insert into jejak (desa_id, waktu, pelaku_nama, pelaku_jabatan, aksi, jenis, objek_tipe, objek_id, objek_nama, nilai_lama, nilai_baru, satuan) values
    (d_mj, pg_temp.waktu(-2, '10:10'), 'Wahyuni', 'Sekretaris Desa', 'mengubah progres fisik', 'proyek', 'proyek', p_kopi, 'Pelatihan pengolahan kopi', '40', '55', 'persen'),
    (d_mj, pg_temp.waktu(-4, '14:40'), 'Wahyuni', 'Sekretaris Desa', 'mengubah progres fisik', 'proyek', 'proyek', p_jalan, 'Pengaspalan jalan Dusun Cikadu', '65', '80', 'persen'),
    (d_mj, pg_temp.waktu(-4, '14:32'), 'Wahyuni', 'Sekretaris Desa', 'mengubah realisasi', 'anggaran', 'proyek', p_jalan, 'Pengaspalan jalan Dusun Cikadu', '170000000', '208000000', 'rupiah'),
    (d_mj, pg_temp.waktu(-9, '09:05'), 'Wahyuni', 'Sekretaris Desa', 'mengubah progres fisik', 'proyek', 'proyek', p_sumur, 'Sumur bor air bersih RW 02', '50', '70', 'persen'),
    (d_mj, pg_temp.waktu(-22, '13:20'), 'Wahyuni', 'Sekretaris Desa', 'mengubah status laporan', 'laporan', 'laporan', null, 'TD-2611-0322', 'ditinjau', 'ditanggapi', 'status'),
    (d_mj, pg_temp.waktu(-30, '16:00'), 'Wahyuni', 'Sekretaris Desa', 'mengubah status laporan', 'laporan', 'laporan', null, 'TD-2611-0301', 'ditanggapi', 'selesai', 'status'),
    (d_sl, pg_temp.waktu(-5, '10:45'), 'Bambang Riyanto', 'Kaur Perencanaan', 'mengubah progres fisik', 'proyek', 'proyek', p_organik, 'Pelatihan pertanian organik', '30', '50', 'persen'),
    (d_sl, pg_temp.waktu(-12, '15:30'), 'Bambang Riyanto', 'Kaur Perencanaan', 'mengubah progres fisik', 'proyek', 'proyek', p_jembatan, 'Jembatan penghubung Dusun Kalisari', '20', '30', 'persen'),
    (d_sl, pg_temp.waktu(-12, '15:22'), 'Bambang Riyanto', 'Kaur Perencanaan', 'mengubah realisasi', 'anggaran', 'proyek', p_jembatan, 'Jembatan penghubung Dusun Kalisari', '132000000', '176000000', 'rupiah'),
    (d_sl, pg_temp.waktu(-14, '09:50'), 'Bambang Riyanto', 'Kaur Perencanaan', 'mengubah status laporan', 'laporan', 'laporan', null, 'TD-2611-0360', 'diterima', 'ditinjau', 'status'),
    (d_sl, pg_temp.waktu(-20, '11:15'), 'Bambang Riyanto', 'Kaur Perencanaan', 'mengubah status laporan', 'laporan', 'laporan', null, 'TD-2611-0315', 'ditinjau', 'ditanggapi', 'status'),
    (d_sl, pg_temp.waktu(-38, '14:00'), 'Bambang Riyanto', 'Kaur Perencanaan', 'mengubah progres fisik', 'proyek', 'proyek', p_paud, 'Rehab gedung PAUD', '15', '25', 'persen'),
    (d_sl, pg_temp.waktu(-45, '10:30'), 'Bambang Riyanto', 'Kaur Perencanaan', 'mengubah progres fisik', 'proyek', 'proyek', p_drainase, 'Drainase jalan desa', '10', '20', 'persen');

  -- ===== serapan bulanan (grafik dasbor admin, TDD §8) =====
  insert into serapan_bulanan (desa_id, bulan, realisasi)
  select d_sm, make_date(tahun, m, 1), v from (values
    (1, 18000000), (2, 32000000), (3, 41000000), (4, 55000000), (5, 62000000), (6, 71000000),
    (7, 88000000), (8, 96000000), (9, 104000000), (10, 118000000), (11, 121600000), (12, 37000000)
  ) as t(m, v);
end;
$$;

set session_replication_role = origin;
