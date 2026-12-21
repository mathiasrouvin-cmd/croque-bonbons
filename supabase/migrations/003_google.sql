-- Connexion Google via Supabase Auth. Supabase vérifie le jeton Google ; PostgREST nous transmet
-- son contenu signé dans request.jwt.claims. On ouvre ensuite une session de jeu ordinaire.
alter table game.users alter column pass_hash drop not null;
alter table game.users add column google_id uuid unique;

create function game.google_id() returns uuid language sql stable as $$
  select case when c -> 'app_metadata' ->> 'provider' = 'google' then (c ->> 'sub')::uuid end
  from (select nullif(current_setting('request.jwt.claims', true), '')::jsonb as c) t $$;

create or replace function game.profile(p_user bigint) returns jsonb language sql stable as $$
  select jsonb_build_object('id', u.id, 'name', u.name, 'avatar', u.avatar, 'coins', u.coins,
    'guild', u.guild_id, 'role', u.role, 'google', u.google_id is not null, 'password', u.pass_hash is not null,
    'gift', u.last_gift is distinct from (now() at time zone 'utc')::date,
    'progress', coalesce((select jsonb_object_agg(level, jsonb_build_object('stars', stars, 'score', score))
      from game.progress where user_id = u.id), '{}'::jsonb))
  from game.users u where u.id = p_user $$;

-- Connexion ou création. Sans pseudo, un nouveau joueur reçoit {needs_name: true}.
create function public.cb_google(p_name text default null, p_avatar int default 0) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare gid uuid := game.google_id(); uid bigint;
begin
  if gid is null then raise exception 'Connexion Google invalide, recommence.'; end if;
  select id into uid from game.users where google_id = gid;
  if uid is null then
    if p_name is null then return jsonb_build_object('needs_name', true); end if;
    if p_name !~ '^[[:alnum:]_-]{3,16}$' then raise exception 'Pseudo : 3 à 16 lettres, chiffres, - ou _.'; end if;
    insert into game.users (name, avatar, google_id)
      values (p_name, least(greatest(coalesce(p_avatar, 0), 0), 5), gid) on conflict do nothing returning id into uid;
    if uid is null then raise exception 'Ce pseudo est déjà pris.'; end if;
    return jsonb_build_object('token', game.open_session(uid), 'me', game.profile(uid), 'created', true);
  end if;
  return jsonb_build_object('token', game.open_session(uid), 'me', game.profile(uid));
end $$;

-- Rattache Google à un compte existant : permet aussi de le retrouver si le mot de passe est oublié.
create function public.cb_google_link(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); gid uuid := game.google_id();
begin
  if gid is null then raise exception 'Connexion Google invalide, recommence.'; end if;
  if exists (select 1 from game.users where google_id = gid and id <> u.id) then raise exception 'Ce compte Google est déjà lié à un autre joueur.'; end if;
  update game.users set google_id = gid where id = u.id;
  return game.profile(u.id);
end $$;

-- Un compte Google n'a pas de mot de passe : pass_hash null doit toujours refuser la connexion.
create or replace function public.cb_login(p_name text, p_password text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users;
begin
  select * into u from game.users where lower(name) = lower(p_name) for update;
  if u.locked_until > now() then
    return jsonb_build_object('error', 'Trop d''essais. Réessaie dans quelques minutes.');
  end if;
  if u.id is null or u.pass_hash is null or u.pass_hash <> extensions.crypt(coalesce(p_password, ''), u.pass_hash) then
    update game.users set failed = case when failed >= 7 then 0 else failed + 1 end,
      locked_until = case when failed >= 7 then now() + interval '10 minutes' end where id = u.id;
    return jsonb_build_object('error', 'Pseudo ou mot de passe incorrect.');
  end if;
  update game.users set failed = 0, locked_until = null where id = u.id;
  return jsonb_build_object('token', game.open_session(u.id), 'me', game.profile(u.id));
end $$;

-- Sans mot de passe, la suppression se confirme en recopiant le pseudo. L'identité Google (e-mail) est effacée aussi.
create or replace function public.cb_delete_account(p_token text, p_password text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin
  if u.pass_hash is null then
    if p_password is distinct from u.name then raise exception 'Le pseudo ne correspond pas.'; end if;
  elsif u.pass_hash <> extensions.crypt(coalesce(p_password, ''), u.pass_hash) then raise exception 'Mot de passe incorrect.'; end if;
  perform game.leave(u.id);
  delete from game.users where id = u.id;
  if u.google_id is not null and to_regclass('auth.users') is not null then
    execute 'delete from auth.users where id = $1' using u.google_id;
  end if;
  return jsonb_build_object('ok', true);
end $$;

revoke all on function game.google_id(), public.cb_google(text, int), public.cb_google_link(text) from public;
grant execute on function public.cb_google(text, int), public.cb_google_link(text) to anon, authenticated;
