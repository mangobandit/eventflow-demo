-- Deployed with the wedding site. The two key hashes and the letters are seeded
-- separately in the private database and are never part of the site source.
create schema advent_private;
revoke all on schema advent_private from public, anon, authenticated, service_role;

create table advent_private.keys (
  access_role text primary key check (access_role in ('reader', 'editor')),
  token_hash bytea not null unique check (octet_length(token_hash) = 32)
);

create table advent_private.letters (
  day integer primary key check (day between 1 and 24),
  message text not null check (char_length(message) between 1 and 2000 and message ~ '[^[:space:]]'),
  revision integer not null default 1 check (revision > 0)
);

alter table advent_private.keys enable row level security;
alter table advent_private.letters enable row level security;
revoke all on advent_private.keys, advent_private.letters from public, anon, authenticated, service_role;

create function advent_private.require_role(access_key text)
returns text
language plpgsql stable security invoker
set search_path = ''
as $$
declare
  matched_role text;
begin
  if octet_length(access_key) between 32 and 256 then
    select k.access_role into matched_role
      from advent_private.keys as k
      where k.token_hash = pg_catalog.sha256(pg_catalog.convert_to(access_key, 'UTF8'));
  end if;
  if matched_role is null then
    raise exception using errcode = '42501', message = 'A valid calendar link is required.';
  end if;
  return matched_role;
end;
$$;
revoke all on function advent_private.require_role(text) from public, anon, authenticated, service_role;

create function public.advent_calendar_read(access_key text)
returns jsonb
language plpgsql volatile security definer
set search_path = ''
set timezone = 'UTC'
as $$
declare
  viewer_role text := advent_private.require_role(access_key);
  first_day constant date := date '2026-12-01';
  local_today date := (statement_timestamp() at time zone 'Europe/Madrid')::date;
  following_unlock date := greatest(first_day, local_today + 1);
  letters_json jsonb;
begin
  select jsonb_agg(
    jsonb_build_object('day', d.day, 'message', l.message, 'revision', l.revision)
    order by d.day
  ) into letters_json
  from pg_catalog.generate_series(1, 24) as d(day)
  left join advent_private.letters as l
    on l.day = d.day and (viewer_role = 'editor' or first_day + (d.day - 1) <= local_today);

  return jsonb_build_object(
    'role', viewer_role,
    'today', to_char(local_today, 'YYYY-MM-DD'),
    'next_unlock', case when following_unlock <= date '2026-12-24'
      then following_unlock::timestamp at time zone 'Europe/Madrid' end,
    'letters', letters_json
  );
end;
$$;

create function public.advent_calendar_write(
  access_key text, letter_day integer, letter_text text, expected_revision integer
)
returns jsonb
language plpgsql volatile security definer
set search_path = ''
as $$
declare
  saved_letter advent_private.letters;
begin
  if advent_private.require_role(access_key) <> 'editor' then
    raise exception using errcode = '42501', message = 'The editing link is required.';
  end if;
  if letter_day is null or letter_day not between 1 and 24
      or expected_revision is null or expected_revision < 1 then
    raise exception using errcode = '22023', message = 'Choose a calendar day and a valid revision.';
  end if;
  if letter_text is null or char_length(letter_text) not between 1 and 2000
      or letter_text !~ '[^[:space:]]' then
    raise exception using errcode = '22023', message = 'Please write a letter between 1 and 2000 characters.';
  end if;

  update advent_private.letters as l
    set message = letter_text, revision = l.revision + 1
    where l.day = letter_day and l.revision = expected_revision
    returning l.* into saved_letter;
  if not found then
    raise exception using errcode = '40001', message = 'This letter changed. Reload it before saving.';
  end if;
  return to_jsonb(saved_letter);
end;
$$;

revoke all on function public.advent_calendar_read(text) from public, anon, authenticated, service_role;
revoke all on function public.advent_calendar_write(text, integer, text, integer) from public, anon, authenticated, service_role;
grant execute on function public.advent_calendar_read(text) to anon, authenticated;
grant execute on function public.advent_calendar_write(text, integer, text, integer) to anon, authenticated;
