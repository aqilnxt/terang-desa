-- RULE-05 kunci akun (ADR-07): dicek dan dihitung sebelum ada sesi, tanpa service role.
-- Fungsi hanya mengembalikan jam terkunci; email tak dikenal diperlakukan sama dengan akun tidak terkunci.

create function public.cek_kunci(p_email text)
returns timestamptz
language sql
stable
security definer
set search_path = public
as $$
  select p.terkunci_sampai
  from pengguna p
  join auth.users u on u.id = p.id
  where lower(u.email) = lower(p_email) and p.terkunci_sampai > now();
$$;

-- 5 gagal berturut-turut → kunci 15 menit; setelah kunci habis hitungan mulai lagi
create function public.catat_gagal_masuk(p_email text)
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
declare
  hasil timestamptz;
begin
  update pengguna p
  set
    gagal_masuk = case when p.terkunci_sampai is not null and p.terkunci_sampai <= now() then 1 else p.gagal_masuk + 1 end,
    terkunci_sampai = case
      when p.terkunci_sampai is not null and p.terkunci_sampai <= now() then null
      when p.gagal_masuk + 1 >= 5 then now() + interval '15 minutes'
      else p.terkunci_sampai
    end
  from auth.users u
  where u.id = p.id and lower(u.email) = lower(p_email)
  returning p.terkunci_sampai into hasil;
  return hasil;
end;
$$;

-- masuk berhasil mereset hitungan (hanya baris milik sesi sendiri)
create function public.reset_gagal_masuk()
returns void
language sql
security definer
set search_path = public
as $$
  update pengguna set gagal_masuk = 0, terkunci_sampai = null where id = auth.uid();
$$;

revoke execute on function public.cek_kunci(text), public.catat_gagal_masuk(text), public.reset_gagal_masuk() from public;
grant execute on function public.cek_kunci(text), public.catat_gagal_masuk(text) to anon, authenticated;
grant execute on function public.reset_gagal_masuk() to authenticated;
