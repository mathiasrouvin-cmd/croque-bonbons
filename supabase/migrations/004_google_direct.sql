-- Google en un appui : le compte est créé tout de suite, avec un pseudo de bonbon modifiable ensuite.
-- On n'utilise pas le vrai nom Google, car le pseudo est visible par tous les joueurs.
create or replace function public.cb_google(p_name text default null, p_avatar int default 0) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare gid uuid := game.google_id(); uid bigint; nm text;
  words text[] := array['Caramel', 'Praline', 'Nougat', 'Guimauve', 'Reglisse', 'Berlingot', 'Dragee', 'Sorbet', 'Meringue', 'Cookie'];
begin
  if gid is null then raise exception 'Connexion Google invalide, recommence.'; end if;
  -- deux retours simultanés du même joueur ne doivent créer qu'un compte
  perform pg_advisory_xact_lock(hashtextextended(gid::text, 0));
  select id into uid from game.users where google_id = gid;
  if uid is not null then
    return jsonb_build_object('token', game.open_session(uid), 'me', game.profile(uid));
  end if;
  for i in 1..20 loop
    nm := words[1 + floor(random() * 10)::int] || (1000 + floor(random() * 9000)::int);
    insert into game.users (name, avatar, google_id) values (nm, floor(random() * 6)::int, gid)
      on conflict do nothing returning id into uid;
    exit when uid is not null;
  end loop;
  if uid is null then raise exception 'Création impossible, réessaie.'; end if;
  return jsonb_build_object('token', game.open_session(uid), 'me', game.profile(uid), 'created', true);
end $$;

create function public.cb_rename(p_token text, p_name text, p_avatar int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin
  if p_name is null or p_name !~ '^[[:alnum:]_-]{3,16}$' then raise exception 'Pseudo : 3 à 16 lettres, chiffres, - ou _.'; end if;
  if exists (select 1 from game.users where lower(name) = lower(p_name) and id <> u.id) then raise exception 'Ce pseudo est déjà pris.'; end if;
  begin
    update game.users set name = p_name, avatar = least(greatest(coalesce(p_avatar, avatar), 0), 5) where id = u.id;
  exception when unique_violation then raise exception 'Ce pseudo est déjà pris.';
  end;
  return game.profile(u.id);
end $$;

revoke all on function public.cb_rename(text, text, int) from public;
grant execute on function public.cb_rename(text, text, int) to anon, authenticated;
