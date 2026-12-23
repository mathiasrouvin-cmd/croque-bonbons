-- Économie : prix et primes revus, bonus de départ (duo, boule magique), calendrier de 7 jours, cadeaux des événements.
-- Mêmes prix que COST (codes : CODE) et mêmes cadeaux que PRIZES dans public/api.js (tests/economie.test.mjs le vérifie).
alter table game.users add column duo int not null default 0 check (duo >= 0),
  add column boule int not null default 0 check (boule >= 0),
  add column gift_day int not null default 0 check (gift_day between 0 and 6), -- prochaine case du calendrier
  add column imported boolean not null default true; -- la partie d'invité a déjà été reprise (cb_import)
alter table game.users alter column imported set default false; -- seuls les comptes créés à partir de maintenant y ont droit

-- Cadeaux d'événement déjà pris : un seul par joueur, événement, période et palier.
create table game.rewards (
  user_id bigint references game.users on delete cascade,
  kind text not null,
  period date not null,
  step int not null,
  primary key (user_id, kind, period, step)
);

-- Achats déjà faits, par identifiant choisi par l'appareil : une réponse perdue se redemande sans payer deux fois.
create table game.purchases (
  user_id bigint references game.users on delete cascade,
  id uuid not null,
  at timestamptz not null default now(),
  primary key (user_id, id)
);

create function game.day() returns date language sql stable set search_path = '' as
$$ select (now() at time zone 'utc')::date $$;
-- Jour d'il y a deux heures : un cadeau de la veille se prend encore jusqu'à 2 h du matin (UTC).
create function game.late_day() returns date language sql stable set search_path = '' as
$$ select ((now() - interval '2 hours') at time zone 'utc')::date $$;
-- Les missions changent chaque jour, le panier et la montée chaque lundi.
create function game.period(p_kind text, p_day date) returns date language sql stable set search_path = '' as
$$ select case when p_kind = 'missions' then p_day when p_kind in ('panier', 'montee') then date_trunc('week', p_day)::date end $$;

-- Le client 2.11 affiche ses prix : ses codes (moves, shuffle, hammer) les gardent. Le nouveau client envoie moves1, shuffle2 et hammer2.
create function game.price(p_item text) returns int language sql immutable set search_path = '' as
$$ select case p_item when 'moves' then 100 when 'shuffle' then 200 when 'hammer' then 300
  when 'shuffle2' then 250 when 'hammer2' then 400 when 'duo' then 250 when 'boule' then 350 when 'lives' then 400
  when 'moves1' then 150 when 'moves2' then 250 when 'moves3' then 400 end $$;

-- Vrai si cet achat est nouveau. Un refus annule la transaction, donc aussi l'identifiant.
create function game.new_purchase(p_user bigint, p_id uuid) returns boolean language plpgsql set search_path = '' as $$
begin
  if p_id is null then return true; end if;
  delete from game.purchases where user_id = p_user and at < now() - interval '180 days';
  insert into game.purchases (user_id, id) values (p_user, p_id) on conflict do nothing;
  return found;
end $$;

create function game.prize(p_kind text, p_step int) returns jsonb language sql immutable set search_path = '' as $$
  select case p_kind
    when 'calendrier' then case p_step when 1 then '{"coins":30}' when 2 then '{"coins":40}' when 3 then '{"shuffle":1}' when 4 then '{"coins":60}'
      when 5 then '{"coins":80}' when 6 then '{"duo":1}' when 7 then '{"coins":150,"hammer":1}' end
    when 'missions' then case when p_step between 1 and 3 then '{"coins":25}' when p_step = 4 then '{"shuffle":1}' end
    when 'panier' then case p_step when 1 then '{"coins":30}' when 2 then '{"coins":50}' when 3 then '{"coins":70,"shuffle":1}'
      when 4 then '{"coins":90}' when 5 then '{"coins":110,"hammer":1}' when 6 then '{"coins":150,"boule":1}' end
    when 'montee' then case p_step when 3 then '{"coins":40}' when 5 then '{"coins":60,"shuffle":1}' when 7 then '{"coins":100,"duo":1}' end
  end::jsonb $$;

create function game.give(p_user bigint, p_prize jsonb) returns void language sql set search_path = '' as $$
  update game.users set coins = coins + coalesce((p_prize ->> 'coins')::int, 0),
    hammer = hammer + coalesce((p_prize ->> 'hammer')::int, 0), shuffle = shuffle + coalesce((p_prize ->> 'shuffle')::int, 0),
    duo = duo + coalesce((p_prize ->> 'duo')::int, 0), boule = boule + coalesce((p_prize ->> 'boule')::int, 0)
  where id = p_user $$;

-- Prime de première réussite : 20 (difficile), 40 (super difficile), 100 (gardien). Même règle que bonusOf() dans public/world.js.
create or replace function game.level_bonus(p_level int) returns int language sql immutable set search_path = '' as $$
  select case when p_level % 20 = 0 then 100 when p_level < 20 then 0 when p_level % 20 = 17 then 40 when p_level % 20 in (7, 13) then 20 else 0 end $$;

create or replace function game.profile(p_user bigint) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('id', u.id, 'name', u.name, 'avatar', u.avatar, 'coins', u.coins,
    'hammer', u.hammer, 'shuffle', u.shuffle, 'duo', u.duo, 'boule', u.boule,
    'guild', u.guild_id, 'role', u.role, 'google', u.google_id is not null, 'password', u.pass_hash is not null,
    'gift', u.last_gift is distinct from game.day(), 'gift_day', u.gift_day,
    'claims', (select jsonb_object_agg(k, jsonb_build_object('at', game.period(k, game.day()), 'steps', coalesce((select jsonb_agg(r.step order by r.step)
      from game.rewards r where r.user_id = u.id and r.kind = k and r.period = game.period(k, game.day())), '[]'::jsonb))) from unnest(array['missions', 'panier', 'montee']) k),
    'progress', coalesce((select jsonb_object_agg(level, jsonb_build_object('stars', stars, 'score', score))
      from game.progress where user_id = u.id), '{}'::jsonb))
  from game.users u where u.id = p_user $$;

-- 10 pièces par étoile nouvelle (20 avant).
create or replace function public.cb_submit_level(p_token text, p_level int, p_score int) returns jsonb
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
  update game.users set coins = coins + 10 * greatest(st - coalesce(old, 0), 0)
      + case when old is null then game.level_bonus(p_level) else 0 end,
    shuffle = shuffle + case when old is null and p_level % 20 = 10 then 1 else 0 end,
    hammer = hammer + case when old is null and p_level % 20 = 0 then 1 else 0 end
    where id = u.id;
  return game.profile(u.id);
end $$;

-- En partie : outils et bonus de départ sortent du stock, les coups en plus coûtent de plus en plus cher.
-- p_id facultatif : les fonctions sont supprimées puis recréées, sinon l'appel à deux arguments du client 2.11 deviendrait ambigu.
drop function public.cb_spend(text, text);
create function public.cb_spend(p_token text, p_item text, p_id uuid default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin
  if not game.new_purchase(u.id, p_id) then return game.profile(u.id); end if;
  if p_item = 'hammer' then
    update game.users set hammer = hammer - 1 where id = u.id and hammer > 0;
    if not found then raise exception 'Plus de marteau : la boutique en vend.'; end if;
  elsif p_item = 'shuffle' then
    update game.users set shuffle = shuffle - 1 where id = u.id and shuffle > 0;
    if not found then raise exception 'Plus de mélange : la boutique en vend.'; end if;
  elsif p_item = 'duo' then
    update game.users set duo = duo - 1 where id = u.id and duo > 0;
    if not found then raise exception 'Plus de duo : la boutique en vend.'; end if;
  elsif p_item = 'boule' then
    update game.users set boule = boule - 1 where id = u.id and boule > 0;
    if not found then raise exception 'Plus de boule magique : la boutique en vend.'; end if;
  elsif p_item in ('moves', 'moves1', 'moves2', 'moves3') then
    update game.users set coins = coins - game.price(p_item) where id = u.id and coins >= game.price(p_item);
    if not found then raise exception 'Pas assez de pièces.'; end if;
  else raise exception 'Bonus inconnu.'; end if;
  return game.profile(u.id);
end $$;

-- « lives » : les vies sont comptées par l'appareil, le serveur encaisse seulement les pièces.
drop function public.cb_buy(text, text);
create function public.cb_buy(p_token text, p_item text, p_id uuid default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); cost int := case when p_item in ('shuffle', 'hammer', 'shuffle2', 'hammer2', 'duo', 'boule', 'lives') then game.price(p_item) end;
begin
  if cost is null then raise exception 'Article inconnu.'; end if;
  if not game.new_purchase(u.id, p_id) then return game.profile(u.id); end if;
  update game.users set coins = coins - cost where id = u.id and coins >= cost;
  if not found then raise exception 'Pas assez de pièces.'; end if;
  if p_item <> 'lives' then perform game.give(u.id, jsonb_build_object(rtrim(p_item, '2'), 1)); end if;
  return game.profile(u.id);
end $$;

-- Cadeau du jour : une case du calendrier par jour. Un jour manqué ne fait rien perdre.
create or replace function public.cb_gift(p_token text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin
  if u.last_gift = game.day() then raise exception 'Cadeau déjà récupéré aujourd''hui.'; end if;
  perform game.give(u.id, game.prize('calendrier', u.gift_day + 1));
  update game.users set last_gift = game.day(), gift_day = (u.gift_day + 1) % 7 where id = u.id;
  return game.profile(u.id);
end $$;

-- Cadeau d'événement : contenu décidé ici, une seule fois par palier. L'appareil dit pour quelle période : celle en cours, ou la précédente pendant deux heures.
create function public.cb_claim(p_token text, p_kind text, p_step int, p_period date) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); prize jsonb := game.prize(p_kind, p_step); d date := game.day();
begin
  if prize is null or game.period(p_kind, d) is null then raise exception 'Cadeau inconnu.'; end if;
  if p_period is distinct from game.period(p_kind, d) then
    d := game.late_day();
    if p_period is distinct from game.period(p_kind, d) then raise exception 'Vérifie la date et l''heure de ton téléphone.'; end if;
  end if;
  if not exists (select 1 from game.progress where user_id = u.id and level = 19) then raise exception 'Les événements commencent au niveau 20.'; end if;
  if p_kind = 'montee' and extract(isodow from d) < 6 then raise exception 'La montée du week-end est terminée.'; end if;
  if p_kind = 'missions' and p_step = 4 and (select count(*) from game.rewards where user_id = u.id and kind = p_kind and period = p_period and step < 4) < 3
    then raise exception 'Termine d''abord les trois missions.'; end if;
  insert into game.rewards (user_id, kind, period, step) values (u.id, p_kind, p_period, p_step) on conflict do nothing;
  if not found then raise exception 'Cadeau déjà récupéré.'; end if;
  delete from game.rewards where user_id = u.id and period < game.day() - 30;
  perform game.give(u.id, prize);
  return game.profile(u.id);
end $$;

-- Reprise de la partie d'invité, une seule fois, par un compte tout neuf, après l'envoi de ses niveaux.
-- On garde le plus grand entre ce que les niveaux ont déjà donné et ce qu'avait l'invité, plafonné d'après la progression enregistrée.
create function public.cb_import(p_token text, p_guest jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); stars int; primes int; hammers int; shuffles int;
begin
  if u.imported or u.created_at < now() - interval '7 days' then raise exception 'Partie d''invité déjà reprise.'; end if;
  select coalesce(sum(p.stars), 0), coalesce(sum(game.level_bonus(p.level)), 0), count(*) filter (where p.level % 20 = 0), count(*) filter (where p.level % 20 = 10)
    into stars, primes, hammers, shuffles from game.progress p where p.user_id = u.id;
  update game.users set imported = true,
    coins = greatest(coins, least(coalesce((p_guest ->> 'coins')::int, 0), 200 + 20 * stars + primes + 1000)),
    hammer = greatest(hammer, least(coalesce((p_guest ->> 'hammer')::int, 0), hammers + 10)), shuffle = greatest(shuffle, least(coalesce((p_guest ->> 'shuffle')::int, 0), shuffles + 10)),
    duo = greatest(duo, least(coalesce((p_guest ->> 'duo')::int, 0), 10)), boule = greatest(boule, least(coalesce((p_guest ->> 'boule')::int, 0), 10)),
    gift_day = greatest(0, least(6, coalesce((p_guest ->> 'gift_day')::int, 0))),
    last_gift = case when p_guest ->> 'gift' = game.day()::text then game.day() else last_gift end
    where id = u.id;
  -- cadeaux d'événement déjà pris par l'invité pendant la période en cours
  insert into game.rewards (user_id, kind, period, step)
    select u.id, k, game.period(k, game.day()), s from unnest(array['missions', 'panier', 'montee']) k, generate_series(1, 7) s
    where p_guest -> 'claims' -> k ->> 'at' = game.period(k, game.day())::text and p_guest -> 'claims' -> k -> 'steps' @> to_jsonb(s) and game.prize(k, s) is not null
    on conflict do nothing;
  return game.profile(u.id);
end $$;

revoke all on function game.day(), game.late_day(), game.period(text, date), game.price(text), game.prize(text, int), game.give(bigint, jsonb), game.new_purchase(bigint, uuid),
  public.cb_buy(text, text, uuid), public.cb_spend(text, text, uuid), public.cb_claim(text, text, int, date), public.cb_import(text, jsonb) from public;
grant execute on function public.cb_buy(text, text, uuid), public.cb_spend(text, text, uuid), public.cb_claim(text, text, int, date), public.cb_import(text, jsonb) to anon, authenticated;
