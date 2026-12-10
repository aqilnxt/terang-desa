-- Skema awal Terang Desa (TDD §4). Aturan bisnis: SRS RULE-01 s.d. RULE-12.

create type peran_pengguna as enum ('admin_desa', 'pengawas');
create type kategori_laporan as enum ('pekerjaan_mangkrak', 'barang_tidak_sesuai', 'lainnya');
create type status_laporan as enum ('diterima', 'ditinjau', 'ditanggapi', 'selesai');
create type jenis_jejak as enum ('anggaran', 'proyek', 'laporan');
create type satuan_jejak as enum ('rupiah', 'persen', 'status', 'teks');

-- ---------- tabel ----------

create table wilayah (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  kabupaten text not null
);

create table desa (
  id uuid primary key default gen_random_uuid(),
  wilayah_id uuid not null references wilayah (id),
  nama text not null,
  slug text not null unique,
  inisial text not null,
  lat numeric,
  lng numeric
);

create table pengguna (
  id uuid primary key references auth.users (id) on delete cascade,
  nama text not null,
  jabatan text not null,
  peran peran_pengguna not null,
  desa_id uuid references desa (id),
  wilayah_id uuid references wilayah (id),
  gagal_masuk int not null default 0,
  terkunci_sampai timestamptz,
  constraint pengguna_lingkup check (
    (peran = 'admin_desa' and desa_id is not null)
    or (peran = 'pengawas' and wilayah_id is not null)
  )
);

create table apbdes (
  id uuid primary key default gen_random_uuid(),
  desa_id uuid not null references desa (id),
  tahun int not null,
  pendapatan bigint not null check (pendapatan >= 0),
  unique (desa_id, tahun)
);

create table bidang (
  id smallint primary key check (id between 1 and 5),
  nama text not null
);

create table pos_anggaran (
  id uuid primary key default gen_random_uuid(),
  apbdes_id uuid not null references apbdes (id),
  bidang_id smallint not null references bidang (id),
  nama text not null check (char_length(nama) between 3 and 120),
  keterangan text check (char_length(keterangan) <= 200),
  anggaran bigint not null check (anggaran between 0 and 100000000000),
  realisasi bigint not null default 0,
  constraint realisasi_dalam_anggaran check (realisasi between 0 and anggaran)
);

create table proyek (
  id uuid primary key default gen_random_uuid(),
  desa_id uuid not null references desa (id),
  pos_id uuid not null unique references pos_anggaran (id),
  nama text not null check (char_length(nama) between 3 and 120),
  lokasi text not null check (char_length(lokasi) between 3 and 160),
  lat numeric,
  lng numeric,
  tanggal_mulai date not null,
  target_selesai date not null,
  pelaksana text check (char_length(pelaksana) <= 120),
  kode_papan text not null,
  sumber_dana text not null default 'Dana Desa',
  progres int not null default 0 check (progres between 0 and 100),
  update_terakhir timestamptz not null default now(),
  unique (desa_id, kode_papan),
  constraint target_setelah_mulai check (target_selesai >= tanggal_mulai)
);

create table progres (
  id uuid primary key default gen_random_uuid(),
  proyek_id uuid not null references proyek (id),
  progres int not null check (progres between 0 and 100),
  catatan text,
  dibuat_oleh uuid references pengguna (id),
  oleh_nama text not null,
  dibuat_pada timestamptz not null default now()
);

create table laporan (
  id uuid primary key default gen_random_uuid(),
  tiket text not null unique,
  desa_id uuid not null references desa (id),
  proyek_id uuid references proyek (id),
  kategori kategori_laporan not null,
  keterangan text not null check (char_length(keterangan) >= 20),
  lat numeric not null,
  lng numeric not null,
  lokasi_label text,
  nama text,
  whatsapp text,
  status status_laporan not null default 'diterima',
  diterima_pada timestamptz not null default now(),
  ditinjau_pada timestamptz,
  ditanggapi_pada timestamptz,
  selesai_pada timestamptz,
  balasan text,
  dibalas_oleh uuid references pengguna (id),
  dibalas_nama text,
  ringkasan_ai text
);

create table foto (
  id uuid primary key default gen_random_uuid(),
  progres_id uuid references progres (id) on delete cascade,
  laporan_id uuid references laporan (id) on delete cascade,
  path text not null,
  mime text not null check (mime in ('image/jpeg', 'image/png')),
  ukuran int not null check (ukuran between 1 and 5242880),
  constraint satu_pemilik check ((progres_id is null) <> (laporan_id is null))
);

create table nomor_tiket (
  periode text primary key,
  terakhir int not null default 0
);

create table jejak (
  id uuid primary key default gen_random_uuid(),
  desa_id uuid not null references desa (id),
  waktu timestamptz not null default now(),
  pelaku_id uuid references pengguna (id),
  pelaku_nama text not null,
  pelaku_jabatan text not null,
  aksi text not null,
  jenis jenis_jejak not null,
  objek_tipe text not null,
  objek_id uuid,
  objek_nama text not null,
  nilai_lama text,
  nilai_baru text,
  satuan satuan_jejak not null
);

create table batas_laporan (
  ip_hash text not null,
  waktu timestamptz not null default now()
);

-- grafik serapan bulanan dasbor admin (TDD §8: dari seed)
create table serapan_bulanan (
  desa_id uuid not null references desa (id),
  bulan date not null,
  realisasi bigint not null check (realisasi >= 0),
  primary key (desa_id, bulan)
);

create index on desa (wilayah_id);
create index on pos_anggaran (apbdes_id);
create index on proyek (desa_id);
create index on progres (proyek_id, dibuat_pada desc);
create index on laporan (desa_id, status);
create index on laporan (proyek_id);
create index on foto (progres_id);
create index on foto (laporan_id);
create index on jejak (desa_id, waktu desc);
create index on batas_laporan (ip_hash, waktu);

-- ---------- helper sesi ----------

create function public.pengguna_saat_ini()
returns pengguna
language sql
stable
security definer
set search_path = public
as $$
  select * from pengguna where id = auth.uid()
$$;

create function public.desa_admin()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select desa_id from pengguna where id = auth.uid() and peran = 'admin_desa'
$$;

create function public.wilayah_pengawas()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select wilayah_id from pengguna where id = auth.uid() and peran = 'pengawas'
$$;

-- ---------- RULE-03 nomor tiket ----------

create function public.ambil_nomor_tiket(waktu timestamptz default now())
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  p text := to_char(waktu at time zone 'Asia/Jakarta', 'YYMM');
  n int;
begin
  insert into nomor_tiket (periode, terakhir) values (p, 1)
  on conflict (periode) do update set terakhir = nomor_tiket.terakhir + 1
  returning terakhir into n;
  return 'TD-' || p || '-' || lpad(n::text, 4, '0');
end;
$$;

revoke execute on function public.ambil_nomor_tiket(timestamptz) from public, anon, authenticated;

-- ---------- RULE-04 status laporan hanya maju ----------

create function public.cek_status_laporan()
returns trigger
language plpgsql
as $$
begin
  if new.status < old.status then
    raise exception 'INVALID_TRANSITION' using errcode = 'P0001';
  end if;
  if new.status >= 'ditinjau' and new.ditinjau_pada is null then
    new.ditinjau_pada := now();
  end if;
  if new.status >= 'ditanggapi' and new.ditanggapi_pada is null then
    new.ditanggapi_pada := now();
  end if;
  if new.status = 'selesai' and new.selesai_pada is null then
    new.selesai_pada := now();
  end if;
  return new;
end;
$$;

create trigger laporan_status_maju
before update of status on laporan
for each row execute function public.cek_status_laporan();

-- ---------- RULE-08 / RULE-09 jejak lewat trigger (ADR-04) ----------

create function public.tulis_jejak(
  p_desa uuid, p_aksi text, p_jenis jenis_jejak, p_tipe text, p_objek uuid,
  p_nama text, p_lama text, p_baru text, p_satuan satuan_jejak
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  u pengguna;
begin
  select * into u from pengguna where id = auth.uid();
  insert into jejak (desa_id, pelaku_id, pelaku_nama, pelaku_jabatan, aksi, jenis, objek_tipe, objek_id, objek_nama, nilai_lama, nilai_baru, satuan)
  values (p_desa, u.id, coalesce(u.nama, 'Sistem'), coalesce(u.jabatan, '—'), p_aksi, p_jenis, p_tipe, p_objek, p_nama, p_lama, p_baru, p_satuan);
end;
$$;

create function public.jejak_pos()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  d uuid;
  r record := coalesce(new, old);
  tipe text := case when exists (select 1 from proyek where pos_id = r.id) then 'proyek' else 'pos' end;
begin
  select desa_id into d from apbdes where id = r.apbdes_id;
  if tg_op = 'INSERT' then
    perform tulis_jejak(d, 'menambah pos anggaran', 'anggaran', tipe, new.id, new.nama, null, new.anggaran::text, 'rupiah');
  elsif tg_op = 'DELETE' then
    perform tulis_jejak(d, 'menghapus pos anggaran', 'anggaran', tipe, old.id, old.nama, old.anggaran::text, null, 'rupiah');
  else
    if new.realisasi <> old.realisasi then
      perform tulis_jejak(d, 'mengubah realisasi', 'anggaran', tipe, new.id, new.nama, old.realisasi::text, new.realisasi::text, 'rupiah');
    end if;
    if new.anggaran <> old.anggaran then
      perform tulis_jejak(d, 'mengubah anggaran', 'anggaran', tipe, new.id, new.nama, old.anggaran::text, new.anggaran::text, 'rupiah');
    end if;
  end if;
  return r;
end;
$$;

create trigger pos_anggaran_jejak
after insert or update or delete on pos_anggaran
for each row execute function public.jejak_pos();

create function public.jejak_proyek()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    perform tulis_jejak(new.desa_id, 'menambah proyek', 'proyek', 'proyek', new.id, new.nama, null, new.nama, 'teks');
    return new;
  end if;
  if new.progres <> old.progres then
    perform tulis_jejak(new.desa_id, 'mengubah progres fisik', 'proyek', 'proyek', new.id, new.nama, old.progres::text, new.progres::text, 'persen');
  end if;
  if new.target_selesai <> old.target_selesai then
    perform tulis_jejak(new.desa_id, 'mengubah target selesai', 'proyek', 'proyek', new.id, new.nama, old.target_selesai::text, new.target_selesai::text, 'teks');
  end if;
  if new.nama <> old.nama or new.lokasi <> old.lokasi then
    perform tulis_jejak(new.desa_id, 'mengubah data proyek', 'proyek', 'proyek', new.id, new.nama, old.nama, new.nama, 'teks');
  end if;
  return new;
end;
$$;

create trigger proyek_jejak
after insert or update on proyek
for each row execute function public.jejak_proyek();

create function public.jejak_laporan()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status <> old.status then
    perform tulis_jejak(new.desa_id, 'mengubah status laporan', 'laporan', 'laporan', new.id, new.tiket, old.status::text, new.status::text, 'status');
  end if;
  return new;
end;
$$;

create trigger laporan_jejak
after update of status on laporan
for each row execute function public.jejak_laporan();

-- progres baru memperbarui proyek (progres + update terakhir); jejak progres ditulis trigger proyek
create function public.terapkan_progres()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update proyek set progres = new.progres, update_terakhir = new.dibuat_pada where id = new.proyek_id;
  return new;
end;
$$;

create trigger progres_ke_proyek
after insert on progres
for each row execute function public.terapkan_progres();

-- ---------- view (ADR-03): dihitung saat dibaca ----------

-- RULE-01 alarm + RULE-07 dana terpakai
create view v_proyek_status as
select
  p.*,
  pa.anggaran,
  pa.realisasi,
  pa.bidang_id,
  case when pa.anggaran = 0 then 0 else floor(pa.realisasi * 100.0 / pa.anggaran)::int end as dana_terpakai,
  case when p.progres >= 100 then 'selesai' else 'berjalan' end as status,
  (case when pa.anggaran = 0 then 0 else floor(pa.realisasi * 100.0 / pa.anggaran)::int end) - p.progres as selisih_poin,
  case when p.progres >= 100 then 0 else greatest((now() at time zone 'Asia/Jakarta')::date - p.target_selesai, 0) end as terlambat_hari,
  (now() at time zone 'Asia/Jakarta')::date - (p.update_terakhir at time zone 'Asia/Jakarta')::date as hari_tanpa_update,
  p.progres < 100 and (
    (case when pa.anggaran = 0 then 0 else floor(pa.realisasi * 100.0 / pa.anggaran)::int end) - p.progres > 30
    or (now() at time zone 'Asia/Jakarta')::date > p.target_selesai
    or (now() at time zone 'Asia/Jakarta')::date - (p.update_terakhir at time zone 'Asia/Jakarta')::date > 30
  ) as alarm
from proyek p
join pos_anggaran pa on pa.id = p.pos_id;

-- ringkasan APBDes tahun berjalan per desa (FR-02)
create view v_desa_ringkasan as
select
  d.id as desa_id,
  a.tahun,
  a.pendapatan,
  coalesce(sum(pa.anggaran), 0)::bigint as belanja,
  coalesce(sum(pa.realisasi), 0)::bigint as realisasi,
  case when coalesce(sum(pa.anggaran), 0) = 0 then 0 else floor(sum(pa.realisasi) * 100.0 / sum(pa.anggaran))::int end as serapan,
  (coalesce(sum(pa.anggaran), 0) - coalesce(sum(pa.realisasi), 0))::bigint as sisa,
  (select coalesce(floor(avg(p.progres)), 0)::int from proyek p where p.desa_id = d.id) as rata_progres,
  (select count(*) from v_proyek_status s where s.desa_id = d.id and s.alarm)::int as alarm_aktif
from desa d
join apbdes a on a.desa_id = d.id and a.tahun = extract(year from now() at time zone 'Asia/Jakarta')::int
left join pos_anggaran pa on pa.apbdes_id = a.id
group by d.id, a.id;

-- RULE-02 skor transparansi
create view v_desa_skor as
with kelengkapan as (
  select d.id as desa_id,
    (
      select count(*) filter (where p.lat is not null and p.lng is not null and p.pelaksana is not null
        and exists (select 1 from progres g join foto f on f.progres_id = g.id where g.proyek_id = p.id))
      from proyek p where p.desa_id = d.id
    ) + (
      select count(*) filter (where pa.keterangan is not null)
      from pos_anggaran pa join apbdes a on a.id = pa.apbdes_id
      where a.desa_id = d.id and not exists (select 1 from proyek p where p.pos_id = pa.id)
    ) as lengkap,
    (select count(*) from proyek p where p.desa_id = d.id)
    + (
      select count(*) from pos_anggaran pa join apbdes a on a.id = pa.apbdes_id
      where a.desa_id = d.id and not exists (select 1 from proyek p where p.pos_id = pa.id)
    ) as total
  from desa d
),
komponen as (
  select d.id as desa_id, d.wilayah_id,
    case when k.total = 0 then 100 else floor(k.lengkap * 100.0 / k.total)::int end as kelengkapan,
    coalesce((
      select floor(count(*) filter (where (now() at time zone 'Asia/Jakarta')::date - (p.update_terakhir at time zone 'Asia/Jakarta')::date <= 30) * 100.0 / nullif(count(*), 0))::int
      from proyek p where p.desa_id = d.id
    ), 100) as kebaruan,
    coalesce((
      select floor(count(*) filter (where l.status in ('ditanggapi', 'selesai')) * 100.0 / nullif(count(*), 0))::int
      from laporan l where l.desa_id = d.id
    ), 100) as tindak_lanjut
  from desa d join kelengkapan k on k.desa_id = d.id
)
select
  desa_id, wilayah_id, kelengkapan, kebaruan, tindak_lanjut,
  floor((kelengkapan + kebaruan + tindak_lanjut) / 3.0)::int as skor,
  case
    when floor((kelengkapan + kebaruan + tindak_lanjut) / 3.0) >= 80 then 'tinggi'
    when floor((kelengkapan + kebaruan + tindak_lanjut) / 3.0) >= 60 then 'sedang'
    else 'rendah'
  end as tingkat,
  rank() over (partition by wilayah_id order by floor((kelengkapan + kebaruan + tindak_lanjut) / 3.0) desc)::int as peringkat
from komponen;

-- ---------- RLS (ADR-02) ----------

alter table wilayah enable row level security;
alter table desa enable row level security;
alter table pengguna enable row level security;
alter table apbdes enable row level security;
alter table bidang enable row level security;
alter table pos_anggaran enable row level security;
alter table proyek enable row level security;
alter table progres enable row level security;
alter table foto enable row level security;
alter table laporan enable row level security;
alter table nomor_tiket enable row level security;
alter table jejak enable row level security;
alter table batas_laporan enable row level security;
alter table serapan_bulanan enable row level security;

-- data publik: semua orang boleh baca
create policy baca_publik on wilayah for select using (true);
create policy baca_publik on desa for select using (true);
create policy baca_publik on apbdes for select using (true);
create policy baca_publik on bidang for select using (true);
create policy baca_publik on pos_anggaran for select using (true);
create policy baca_publik on proyek for select using (true);
create policy baca_publik on progres for select using (true);
create policy baca_publik on foto for select using (progres_id is not null);
create policy baca_publik on jejak for select using (true);
create policy baca_publik on serapan_bulanan for select using (true);

-- pengguna: baca baris sendiri
create policy baca_diri on pengguna for select using (id = auth.uid());

-- admin desa: tulis data desanya sendiri (RULE-11)
create policy admin_tulis on pos_anggaran for all
  using (exists (select 1 from apbdes a where a.id = apbdes_id and a.desa_id = public.desa_admin()))
  with check (exists (select 1 from apbdes a where a.id = apbdes_id and a.desa_id = public.desa_admin()));
create policy admin_tulis on proyek for all
  using (desa_id = public.desa_admin())
  with check (desa_id = public.desa_admin());
create policy admin_tambah on progres for insert
  with check (exists (select 1 from proyek p where p.id = proyek_id and p.desa_id = public.desa_admin()));
create policy admin_foto on foto for insert
  with check (exists (select 1 from progres g join proyek p on p.id = g.proyek_id where g.id = progres_id and p.desa_id = public.desa_admin()));

-- laporan: admin desa baca + ubah desanya; pengawas baca wilayahnya (RULE-10, RULE-12)
create policy admin_baca on laporan for select using (desa_id = public.desa_admin());
create policy admin_ubah on laporan for update
  using (desa_id = public.desa_admin())
  with check (desa_id = public.desa_admin());
create policy pengawas_baca on laporan for select
  using (exists (select 1 from desa d where d.id = desa_id and d.wilayah_id = public.wilayah_pengawas()));
create policy admin_foto_laporan on foto for select
  using (exists (select 1 from laporan l where l.id = laporan_id and l.desa_id = public.desa_admin()));

-- nomor_tiket, batas_laporan: tanpa policy, hanya service role (server). jejak: tanpa insert/update/delete policy (RULE-09).
