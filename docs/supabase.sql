-- Session store for the Telegram bot. Replace <SHA256_OF_SESSION_SECRET> before running.
create table public.acko_private_config (id int primary key default 1 check (id = 1), secret_hash text not null);
create table public.acko_sessions (chat_id text primary key, state jsonb not null, updated_at timestamptz not null default now());
create table public.acko_updates (update_id bigint primary key, created_at timestamptz not null default now());
alter table public.acko_private_config enable row level security;
alter table public.acko_sessions enable row level security;
alter table public.acko_updates enable row level security;
revoke all on public.acko_private_config, public.acko_sessions, public.acko_updates from anon, authenticated;
insert into public.acko_private_config (secret_hash) values ('<SHA256_OF_SESSION_SECRET>');

create function public.acko_check(p_secret text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.acko_private_config where secret_hash = encode(sha256(convert_to(p_secret, 'UTF8')), 'hex')) then
    raise exception 'forbidden';
  end if;
end $$;
revoke all on function public.acko_check(text) from public, anon, authenticated;

create function public.acko_claim_update(p_secret text, p_update bigint) returns boolean language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  perform public.acko_check(p_secret);
  delete from public.acko_updates where created_at < now() - interval '2 days';
  insert into public.acko_updates (update_id) values (p_update) on conflict do nothing;
  get diagnostics n = row_count;
  return n = 1;
end $$;

create function public.acko_session_get(p_secret text, p_chat text) returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  perform public.acko_check(p_secret);
  return (select state from public.acko_sessions where chat_id = p_chat and updated_at > now() - interval '2 hours');
end $$;

create function public.acko_session_put(p_secret text, p_chat text, p_state jsonb) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform public.acko_check(p_secret);
  delete from public.acko_sessions where updated_at < now() - interval '1 day';
  insert into public.acko_sessions (chat_id, state) values (p_chat, p_state)
  on conflict (chat_id) do update set state = excluded.state, updated_at = now();
end $$;
