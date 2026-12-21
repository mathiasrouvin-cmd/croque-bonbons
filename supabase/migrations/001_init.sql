-- Croque-Bonbons : tout le backend. Les tables vivent dans le schéma privé "game" ;
-- seules les fonctions public.cb_* sont appelables par les clients.
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;
create schema if not exists game;
revoke all on schema game from public;

create table game.guilds (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 3 and 24),
  emblem int not null default 0 check (emblem between 0 and 5),
  description text not null default '' check (char_length(description) <= 140),
  is_open boolean not null default true,
  code text not null unique,
  created_at timestamptz not null default now()
);
create unique index guilds_name_key on game.guilds (lower(name));

create table game.users (
  id bigint generated always as identity primary key,
  name text not null check (name ~ '^[[:alnum:]_-]{3,16}$'),
  pass_hash text not null,
  avatar int not null default 0 check (avatar between 0 and 5),
  coins int not null default 200 check (coins >= 0),
  last_gift date,
  guild_id bigint references game.guilds on delete set null,
  role text not null default 'member' check (role in ('chief','officer','member')),
  joined_at timestamptz,
  failed int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now()
);
create unique index users_name_key on game.users (lower(name));
create index users_guild on game.users (guild_id);

create table game.sessions (
  token_hash bytea primary key,
  user_id bigint not null references game.users on delete cascade,
  expires_at timestamptz not null default now() + interval '180 days'
);
create index sessions_user on game.sessions (user_id);

create table game.levels (id int primary key, star2 int not null, star3 int not null);

create table game.progress (
  user_id bigint references game.users on delete cascade,
  level int references game.levels,
  stars int not null check (stars between 1 and 3),
  score int not null,
  primary key (user_id, level)
);

create table game.messages (
  id bigint generated always as identity primary key,
  guild_id bigint not null references game.guilds on delete cascade,
  user_id bigint references game.users on delete cascade, -- null = message du jeu
  body text not null check (char_length(body) between 1 and 300),
  created_at timestamptz not null default now()
);
create index messages_guild on game.messages (guild_id, id desc);

create table game.raids (
  id bigint generated always as identity primary key,
  guild_id bigint not null references game.guilds on delete cascade,
  week date not null,
  tier int not null,
  max_hp int not null,
  hp int not null check (hp >= 0),
  defeated_at timestamptz,
  unique (guild_id, week, tier)
);
create table game.attacks (
  id bigint generated always as identity primary key,
  user_id bigint not null references game.users on delete cascade,
  guild_id bigint not null references game.guilds on delete cascade,
  raid_id bigint references game.raids on delete cascade,
  seed int not null,
  damage int,
  started_at timestamptz not null default now(),
  finished_at timestamptz
);
create index attacks_user on game.attacks (user_id, started_at);
create index attacks_raid on game.attacks (raid_id);
create index attacks_guild on game.attacks (guild_id, finished_at);
create table game.claims (
  raid_id bigint references game.raids on delete cascade,
  user_id bigint references game.users on delete cascade,
  primary key (raid_id, user_id)
);

create table game.duels (
  id bigint generated always as identity primary key,
  guild_id bigint not null references game.guilds on delete cascade,
  a bigint not null references game.users on delete cascade,
  b bigint not null references game.users on delete cascade,
  seed int not null,
  a_started timestamptz, b_started timestamptz,
  a_score int, b_score int,
  created_at timestamptz not null default now(),
  check (a <> b)
);
create index duels_a on game.duels (a);
create index duels_b on game.duels (b);
create index duels_guild on game.duels (guild_id);

-- ---------- Fonctions internes ----------
create function game.week() returns date language sql stable as
$$ select date_trunc('week', now() at time zone 'utc')::date $$;
create function game.today() returns timestamptz language sql stable as
$$ select date_trunc('day', now() at time zone 'utc') at time zone 'utc' $$;
create function game.new_seed() returns int language sql volatile as
$$ select 1 + floor(random() * 2000000000)::int $$;
create function game.hash(t text) returns bytea language sql immutable as
$$ select sha256(convert_to(coalesce(t, ''), 'utf8')) $$;

-- Authentifie et verrouille la ligne du joueur : ses actions s'exécutent donc une par une.
create function game.auth(p_token text) returns game.users language plpgsql as $$
declare u game.users;
begin
  select x.* into u from game.users x join game.sessions s on s.user_id = x.id
   where s.token_hash = game.hash(p_token) and s.expires_at > now() for update of x;
  if u.id is null then raise exception 'SESSION'; end if;
  return u;
end $$;

create function game.in_guild(p_token text) returns game.users language plpgsql as $$
declare u game.users := game.auth(p_token);
begin
  if u.guild_id is null then raise exception 'Tu n''es dans aucune guilde.'; end if;
  return u;
end $$;

create function game.open_session(p_user bigint) returns text language plpgsql as $$
declare t text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from game.sessions where user_id = p_user and expires_at < now();
  insert into game.sessions (token_hash, user_id) values (game.hash(t), p_user);
  return t;
end $$;

create function game.profile(p_user bigint) returns jsonb language sql stable as $$
  select jsonb_build_object('id', u.id, 'name', u.name, 'avatar', u.avatar, 'coins', u.coins,
    'guild', u.guild_id, 'role', u.role,
    'gift', u.last_gift is distinct from (now() at time zone 'utc')::date,
    'progress', coalesce((select jsonb_object_agg(level, jsonb_build_object('stars', stars, 'score', score))
      from game.progress where user_id = u.id), '{}'::jsonb))
  from game.users u where u.id = p_user $$;

create function game.say(p_guild bigint, p_text text) returns void language sql as
$$ insert into game.messages (guild_id, body) values (p_guild, p_text) $$;

-- Raid en cours de la semaine : le crée ou passe au palier suivant si besoin.
create function game.current_raid(p_guild bigint) returns game.raids language plpgsql as $$
declare r game.raids; n int; h int;
begin
  perform 1 from game.guilds where id = p_guild for update;
  select * into r from game.raids where guild_id = p_guild and week = game.week() and defeated_at is null
    order by tier desc limit 1 for update;
  if r.id is null then
    select coalesce(max(tier), 0) + 1 into n from game.raids where guild_id = p_guild and week = game.week();
    h := least(60000 * power(1.5, n - 1), 1000000000)::int;
    insert into game.raids (guild_id, week, tier, max_hp, hp) values (p_guild, game.week(), n, h, h) returning * into r;
  end if;
  return r;
end $$;

-- Départ d'un membre : transmet le commandement, supprime la guilde vide.
create function game.leave(p_user bigint) returns void language plpgsql as $$
declare u game.users; heir bigint;
begin
  select * into u from game.users where id = p_user;
  if u.guild_id is null then return; end if;
  perform 1 from game.guilds where id = u.guild_id for update;
  update game.users set guild_id = null, role = 'member', joined_at = null where id = p_user;
  delete from game.duels where guild_id = u.guild_id and p_user in (a, b) and (a_score is null or b_score is null);
  select id into heir from game.users where guild_id = u.guild_id
    order by (role = 'officer') desc, joined_at, id limit 1;
  if heir is null then
    delete from game.guilds where id = u.guild_id;
  else
    if u.role = 'chief' then update game.users set role = 'chief' where id = heir; end if;
    perform game.say(u.guild_id, u.name || ' a quitté la guilde.');
  end if;
end $$;

create function game.enter(p_user game.users, p_guild bigint) returns void language plpgsql as $$
begin
  perform 1 from game.guilds where id = p_guild for update;
  if not found then raise exception 'Guilde introuvable.'; end if;
  if (select count(*) from game.users where guild_id = p_guild) >= 30 then raise exception 'Cette guilde est complète (30 membres).'; end if;
  update game.users set guild_id = p_guild, role = 'member', joined_at = now() where id = p_user.id;
  perform game.say(p_guild, p_user.name || ' a rejoint la guilde !');
end $$;

-- ---------- Comptes ----------
create function public.cb_register(p_name text, p_password text, p_avatar int default 0) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid bigint;
begin
  if p_name is null or p_name !~ '^[[:alnum:]_-]{3,16}$' then raise exception 'Pseudo : 3 à 16 lettres, chiffres, - ou _.'; end if;
  if p_password is null or char_length(p_password) < 8 then raise exception 'Le mot de passe doit faire au moins 8 caractères.'; end if;
  if octet_length(p_password) > 72 then raise exception 'Mot de passe trop long.'; end if;
  insert into game.users (name, pass_hash, avatar)
    values (p_name, extensions.crypt(p_password, extensions.gen_salt('bf', 10)), least(greatest(coalesce(p_avatar, 0), 0), 5))
    on conflict do nothing returning id into uid;
  if uid is null then raise exception 'Ce pseudo est déjà pris.'; end if;
  return jsonb_build_object('token', game.open_session(uid), 'me', game.profile(uid));
end $$;

-- Renvoie {error} au lieu de lever une exception : sinon le compteur d'échecs serait annulé.
create function public.cb_login(p_name text, p_password text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users;
begin
  select * into u from game.users where lower(name) = lower(p_name) for update;
  if u.locked_until > now() then
    return jsonb_build_object('error', 'Trop d''essais. Réessaie dans quelques minutes.');
  end if;
  if u.id is null or u.pass_hash <> extensions.crypt(coalesce(p_password, ''), u.pass_hash) then
    update game.users set failed = case when failed >= 7 then 0 else failed + 1 end,
      locked_until = case when failed >= 7 then now() + interval '10 minutes' end where id = u.id;
    return jsonb_build_object('error', 'Pseudo ou mot de passe incorrect.');
  end if;
  update game.users set failed = 0, locked_until = null where id = u.id;
  return jsonb_build_object('token', game.open_session(u.id), 'me', game.profile(u.id));
end $$;

create function public.cb_logout(p_token text) returns jsonb
language sql security definer set search_path = '' as $$
  with d as (delete from game.sessions where token_hash = game.hash(p_token) returning 1)
  select jsonb_build_object('ok', true, 'n', (select count(*) from d)) $$;

create function public.cb_me(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin return game.profile(u.id); end $$;

create function public.cb_delete_account(p_token text, p_password text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin
  if u.pass_hash <> extensions.crypt(coalesce(p_password, ''), u.pass_hash) then raise exception 'Mot de passe incorrect.'; end if;
  perform game.leave(u.id);
  delete from game.users where id = u.id;
  return jsonb_build_object('ok', true);
end $$;

-- ---------- Aventure ----------
create function public.cb_submit_level(p_token text, p_level int, p_score int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); l game.levels; old int; st int;
begin
  select * into l from game.levels where id = p_level;
  if l.id is null then raise exception 'Niveau inconnu.'; end if;
  if p_score is null or p_score < 0 or p_score > 400000 then raise exception 'Score invalide.'; end if;
  if p_level > 1 and not exists (select 1 from game.progress where user_id = u.id and level = p_level - 1)
    then raise exception 'Niveau encore verrouillé.'; end if;
  st := case when p_score >= l.star3 then 3 when p_score >= l.star2 then 2 else 1 end;
  select stars into old from game.progress where user_id = u.id and level = p_level;
  insert into game.progress as g (user_id, level, stars, score) values (u.id, p_level, st, p_score)
    on conflict (user_id, level) do update set stars = greatest(g.stars, excluded.stars), score = greatest(g.score, excluded.score);
  update game.users set coins = coins + 20 * greatest(st - coalesce(old, 0), 0) where id = u.id;
  return game.profile(u.id);
end $$;

create function public.cb_spend(p_token text, p_item text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); cost int;
begin
  cost := case p_item when 'shuffle' then 40 when 'hammer' then 60 when 'moves' then 100 end;
  if cost is null then raise exception 'Bonus inconnu.'; end if;
  if u.coins < cost then raise exception 'Pas assez de pièces.'; end if;
  update game.users set coins = coins - cost where id = u.id;
  return game.profile(u.id);
end $$;

create function public.cb_gift(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin
  if u.last_gift = (now() at time zone 'utc')::date then raise exception 'Cadeau déjà récupéré aujourd''hui.'; end if;
  update game.users set coins = coins + 50, last_gift = (now() at time zone 'utc')::date where id = u.id;
  return game.profile(u.id);
end $$;

create function public.cb_leaderboard(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin
  return jsonb_build_object(
    'players', coalesce((select jsonb_agg(t) from (
      select x.name, x.avatar, sum(p.stars)::int as stars, max(p.level) as level, g.name as guild, x.id = u.id as me
      from game.progress p join game.users x on x.id = p.user_id left join game.guilds g on g.id = x.guild_id
      group by x.id, g.name order by sum(p.stars) desc, sum(p.score) desc, x.id limit 50) t), '[]'::jsonb),
    'guilds', coalesce((select jsonb_agg(t) from (
      select g.name, g.emblem, sum(a.damage)::bigint as damage, g.id = u.guild_id as me
      from game.attacks a join game.guilds g on g.id = a.guild_id
      where a.finished_at >= game.week()::timestamp at time zone 'utc'
      group by g.id order by sum(a.damage) desc, g.id limit 50) t), '[]'::jsonb));
end $$;

-- ---------- Guildes ----------
create function public.cb_guild_create(p_token text, p_name text, p_emblem int, p_description text, p_open boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); gid bigint; nm text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
begin
  if u.guild_id is not null then raise exception 'Quitte d''abord ta guilde actuelle.'; end if;
  if char_length(nm) not between 3 and 24 then raise exception 'Nom de guilde : 3 à 24 caractères.'; end if;
  insert into game.guilds (name, emblem, description, is_open, code)
    values (nm, least(greatest(coalesce(p_emblem, 0), 0), 5), left(coalesce(btrim(p_description), ''), 140), coalesce(p_open, true),
      upper(encode(extensions.gen_random_bytes(4), 'hex')))
    on conflict do nothing returning id into gid;
  if gid is null then raise exception 'Ce nom de guilde est déjà pris.'; end if;
  update game.users set guild_id = gid, role = 'chief', joined_at = now() where id = u.id;
  perform game.say(gid, u.name || ' a fondé la guilde !');
  return game.profile(u.id);
end $$;

create function public.cb_guild_search(p_token text, p_query text default '') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin
  return coalesce((select jsonb_agg(t) from (
    select g.id, g.name, g.emblem, g.description, count(x.id)::int as members
    from game.guilds g join game.users x on x.guild_id = g.id
    where g.is_open and position(lower(btrim(coalesce(p_query, ''))) in lower(g.name)) > 0
    group by g.id having count(x.id) < 30 order by count(x.id) desc, g.id limit 30) t), '[]'::jsonb);
end $$;

create function public.cb_guild_join(p_token text, p_guild bigint default null, p_code text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); gid bigint;
begin
  if u.guild_id is not null then raise exception 'Quitte d''abord ta guilde actuelle.'; end if;
  if p_code is not null then select id into gid from game.guilds where code = upper(btrim(p_code));
  else select id into gid from game.guilds where id = p_guild and is_open; end if;
  if gid is null then raise exception 'Guilde introuvable ou fermée.'; end if;
  perform game.enter(u, gid);
  return game.profile(u.id);
end $$;

create function public.cb_guild_leave(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token);
begin perform game.leave(u.id); return game.profile(u.id); end $$;

create function public.cb_guild_get(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token); r game.raids := game.current_raid(u.guild_id);
begin
  return jsonb_build_object(
    'guild', (select jsonb_build_object('id', id, 'name', name, 'emblem', emblem, 'description', description, 'open', is_open, 'code', code)
      from game.guilds where id = u.guild_id),
    'me', u.id, 'role', u.role,
    'members', (select jsonb_agg(t) from (
      select x.id, x.name, x.avatar, x.role,
        coalesce((select sum(stars) from game.progress where user_id = x.id), 0)::int as stars,
        coalesce((select sum(damage) from game.attacks where user_id = x.id and guild_id = u.guild_id
          and finished_at >= game.week()::timestamp at time zone 'utc'), 0)::bigint as damage
      from game.users x where x.guild_id = u.guild_id order by 6 desc, 5 desc, x.id) t),
    'raid', jsonb_build_object('id', r.id, 'tier', r.tier, 'hp', r.hp, 'max', r.max_hp,
      'left', 3 - (select count(*) from game.attacks where user_id = u.id and started_at >= game.today())),
    'chests', coalesce((select jsonb_agg(jsonb_build_object('raid', q.id, 'tier', q.tier, 'coins', least(60 + 40 * q.tier, 500)) order by q.id)
      from game.raids q where q.defeated_at is not null
        and exists (select 1 from game.attacks where raid_id = q.id and user_id = u.id and damage > 0)
        and not exists (select 1 from game.claims where raid_id = q.id and user_id = u.id)), '[]'::jsonb),
    'duels', coalesce((select jsonb_agg(t) from (
      select d.id, a.name as a, b.name as b, d.a as a_id, d.b as b_id,
        -- le score adverse reste caché tant que le duel n'est pas terminé
        case when d.a = u.id or d.b_score is not null then d.a_score end as a_score,
        case when d.b = u.id or d.a_score is not null then d.b_score end as b_score,
        d.a_score is not null as a_done, d.b_score is not null as b_done,
        case when d.a = u.id then d.a_started is null when d.b = u.id then d.b_started is null else false end as playable
      from game.duels d join game.users a on a.id = d.a join game.users b on b.id = d.b
      where d.guild_id = u.guild_id and u.id in (d.a, d.b) order by d.id desc limit 15) t), '[]'::jsonb),
    'messages', coalesce((select jsonb_agg(t order by t.id) from (
      select m.id, m.user_id as uid, x.name, x.avatar, m.body, m.created_at as at
      from game.messages m left join game.users x on x.id = m.user_id
      where m.guild_id = u.guild_id order by m.id desc limit 60) t), '[]'::jsonb));
end $$;

create function public.cb_guild_say(p_token text, p_body text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token); t text := btrim(coalesce(p_body, ''));
begin
  if char_length(t) not between 1 and 300 then raise exception 'Message : 1 à 300 caractères.'; end if;
  if (select count(*) from game.messages where user_id = u.id and created_at > now() - interval '10 seconds') >= 5
    then raise exception 'Doucement ! Attends quelques secondes.'; end if;
  insert into game.messages (guild_id, user_id, body) values (u.guild_id, u.id, t);
  delete from game.messages where guild_id = u.guild_id and id <=
    (select id from game.messages where guild_id = u.guild_id order by id desc offset 300 limit 1);
  return jsonb_build_object('ok', true);
end $$;

create function public.cb_guild_unsay(p_token text, p_message bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token);
begin
  delete from game.messages where id = p_message and guild_id = u.guild_id
    and (user_id = u.id or (user_id is not null and u.role in ('chief', 'officer')));
  if not found then raise exception 'Suppression impossible.'; end if;
  return jsonb_build_object('ok', true);
end $$;

create function public.cb_guild_kick(p_token text, p_user bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token); t game.users;
begin
  select * into t from game.users where id = p_user and guild_id = u.guild_id;
  if t.id is null or t.id = u.id or u.role = 'member' or t.role = 'chief' or (u.role = 'officer' and t.role = 'officer')
    then raise exception 'Tu ne peux pas exclure ce membre.'; end if;
  perform game.leave(t.id);
  return jsonb_build_object('ok', true);
end $$;

create function public.cb_guild_role(p_token text, p_user bigint, p_role text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token);
begin
  if u.role <> 'chief' or p_user = u.id then raise exception 'Réservé au chef de guilde.'; end if;
  if p_role is null or p_role not in ('chief', 'officer', 'member') then raise exception 'Rôle inconnu.'; end if;
  update game.users set role = p_role where id = p_user and guild_id = u.guild_id;
  if not found then raise exception 'Membre introuvable.'; end if;
  if p_role = 'chief' then update game.users set role = 'officer' where id = u.id; end if;
  return jsonb_build_object('ok', true);
end $$;

create function public.cb_guild_edit(p_token text, p_description text, p_open boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token);
begin
  if u.role = 'member' then raise exception 'Réservé au chef et aux officiers.'; end if;
  update game.guilds set description = left(coalesce(btrim(p_description), ''), 140), is_open = coalesce(p_open, is_open) where id = u.guild_id;
  return jsonb_build_object('ok', true);
end $$;

-- ---------- Raids ----------
create function public.cb_raid_start(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token); s int := game.new_seed(); aid bigint;
begin
  if (select count(*) from game.attacks where user_id = u.id and started_at >= game.today()) >= 3
    then raise exception 'Tu as utilisé tes 3 attaques du jour.'; end if;
  insert into game.attacks (user_id, guild_id, seed) values (u.id, u.guild_id, s) returning id into aid;
  return jsonb_build_object('attack', aid, 'seed', s);
end $$;

create function public.cb_raid_finish(p_token text, p_attack bigint, p_score int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token); a game.attacks; r game.raids; dmg int;
begin
  select * into a from game.attacks where id = p_attack and user_id = u.id;
  if a.id is null or a.guild_id <> u.guild_id or a.finished_at is not null then raise exception 'Attaque invalide.'; end if;
  if p_score is null or p_score < 0 or p_score > 80000 or now() - a.started_at < interval '10 seconds'
    or now() - a.started_at > interval '1 day' then raise exception 'Score refusé.'; end if;
  r := game.current_raid(u.guild_id);
  dmg := p_score;
  update game.attacks set damage = dmg, raid_id = r.id, finished_at = now() where id = a.id;
  update game.raids set hp = greatest(hp - dmg, 0), defeated_at = case when hp <= dmg then now() end where id = r.id returning * into r;
  perform game.say(u.guild_id, u.name || ' inflige ' || dmg || ' dégâts au boss !');
  if r.defeated_at is not null then
    perform game.say(u.guild_id, 'Boss palier ' || r.tier || ' vaincu ! Un coffre attend chaque participant.');
  end if;
  return jsonb_build_object('damage', dmg, 'hp', r.hp, 'max', r.max_hp, 'defeated', r.defeated_at is not null);
end $$;

create function public.cb_raid_claim(p_token text, p_raid bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); r game.raids;
begin
  select * into r from game.raids where id = p_raid and defeated_at is not null
    and exists (select 1 from game.attacks where raid_id = p_raid and user_id = u.id and damage > 0);
  if r.id is null then raise exception 'Aucun coffre à ouvrir.'; end if;
  insert into game.claims values (r.id, u.id) on conflict do nothing;
  if not found then raise exception 'Coffre déjà ouvert.'; end if;
  update game.users set coins = coins + least(60 + 40 * r.tier, 500) where id = u.id;
  return game.profile(u.id);
end $$;

-- ---------- Duels ----------
create function public.cb_duel_create(p_token text, p_user bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.in_guild(p_token); t game.users;
begin
  select * into t from game.users where id = p_user and guild_id = u.guild_id and id <> u.id;
  if t.id is null then raise exception 'Adversaire introuvable.'; end if;
  if exists (select 1 from game.duels where least(a, b) = least(u.id, t.id) and greatest(a, b) = greatest(u.id, t.id)
    and (a_score is null or b_score is null) and created_at > now() - interval '3 days') then raise exception 'Un duel est déjà en cours avec ce membre.'; end if;
  insert into game.duels (guild_id, a, b, seed) values (u.guild_id, u.id, t.id, game.new_seed());
  perform game.say(u.guild_id, u.name || ' défie ' || t.name || ' en duel !');
  return jsonb_build_object('ok', true);
end $$;

create function public.cb_duel_start(p_token text, p_duel bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); d game.duels;
begin
  select * into d from game.duels where id = p_duel and u.id in (a, b) for update;
  if d.id is null then raise exception 'Duel introuvable.'; end if;
  if (d.a = u.id and d.a_started is not null) or (d.b = u.id and d.b_started is not null)
    then raise exception 'Tu as déjà joué ce duel.'; end if;
  update game.duels set a_started = case when a = u.id then now() else a_started end,
    b_started = case when b = u.id then now() else b_started end where id = d.id;
  return jsonb_build_object('duel', d.id, 'seed', d.seed);
end $$;

create function public.cb_duel_finish(p_token text, p_duel bigint, p_score int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); d game.duels; an text; bn text;
begin
  select * into d from game.duels where id = p_duel and u.id in (a, b) for update;
  if d.id is null then raise exception 'Duel introuvable.'; end if;
  if p_score is null or p_score < 0 or p_score > 80000
    or (d.a = u.id and (d.a_score is not null or d.a_started is null or now() - d.a_started < interval '10 seconds'))
    or (d.b = u.id and (d.b_score is not null or d.b_started is null or now() - d.b_started < interval '10 seconds'))
    then raise exception 'Score refusé.'; end if;
  update game.duels set a_score = case when a = u.id then p_score else a_score end,
    b_score = case when b = u.id then p_score else b_score end where id = d.id returning * into d;
  if d.a_score is not null and d.b_score is not null then
    select name into an from game.users where id = d.a; select name into bn from game.users where id = d.b;
    perform game.say(d.guild_id, case when d.a_score = d.b_score then 'Égalité entre ' || an || ' et ' || bn || ' !'
      when d.a_score > d.b_score then an || ' bat ' || bn || ' en duel !' else bn || ' bat ' || an || ' en duel !' end);
    if d.a_score <> d.b_score then
      update game.users set coins = coins + 30 where id = case when d.a_score > d.b_score then d.a else d.b end;
    end if;
  end if;
  return jsonb_build_object('mine', p_score, 'other', case when d.a = u.id then d.b_score else d.a_score end);
end $$;

-- ---------- Droits ----------
do $$
declare f regprocedure;
begin
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'game' or (n.nspname = 'public' and p.proname like 'cb\_%') loop
    execute format('revoke all on function %s from public', f);
  end loop;
  for f in select p.oid::regprocedure from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname like 'cb\_%' loop
    execute format('grant execute on function %s to anon, authenticated', f);
  end loop;
end $$;
