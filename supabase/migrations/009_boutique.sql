-- Marteaux et mélanges : un stock par joueur, rempli par la boutique et par l'aventure. En partie, on ne dépense plus de pièces pour eux.
alter table game.users add column hammer int not null default 0 check (hammer >= 0),
  add column shuffle int not null default 0 check (shuffle >= 0);
-- Les outils des niveaux déjà réussis sont offerts.
update game.users u set
  shuffle = (select count(*) from game.progress p where p.user_id = u.id and p.level % 20 = 10),
  hammer = (select count(*) from game.progress p where p.user_id = u.id and p.level % 20 = 0);

create or replace function game.profile(p_user bigint) returns jsonb language sql stable as $$
  select jsonb_build_object('id', u.id, 'name', u.name, 'avatar', u.avatar, 'coins', u.coins, 'hammer', u.hammer, 'shuffle', u.shuffle,
    'guild', u.guild_id, 'role', u.role, 'google', u.google_id is not null, 'password', u.pass_hash is not null,
    'gift', u.last_gift is distinct from (now() at time zone 'utc')::date,
    'progress', coalesce((select jsonb_object_agg(level, jsonb_build_object('stars', stars, 'score', score))
      from game.progress where user_id = u.id), '{}'::jsonb))
  from game.users u where u.id = p_user $$;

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
  update game.users set coins = coins + 20 * greatest(st - coalesce(old, 0), 0)
      + case when old is null then game.level_bonus(p_level) else 0 end,
    shuffle = shuffle + case when old is null and p_level % 20 = 10 then 1 else 0 end,
    hammer = hammer + case when old is null and p_level % 20 = 0 then 1 else 0 end
    where id = u.id;
  return game.profile(u.id);
end $$;

-- En partie : les outils sortent du stock, seuls les coups en plus coûtent des pièces.
create or replace function public.cb_spend(p_token text, p_item text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token);
begin
  if p_item = 'hammer' then
    update game.users set hammer = hammer - 1 where id = u.id and hammer > 0;
    if not found then raise exception 'Plus de marteau : la boutique en vend.'; end if;
  elsif p_item = 'shuffle' then
    update game.users set shuffle = shuffle - 1 where id = u.id and shuffle > 0;
    if not found then raise exception 'Plus de mélange : la boutique en vend.'; end if;
  elsif p_item = 'moves' then
    update game.users set coins = coins - 100 where id = u.id and coins >= 100;
    if not found then raise exception 'Pas assez de pièces.'; end if;
  else raise exception 'Bonus inconnu.'; end if;
  return game.profile(u.id);
end $$;

create function public.cb_buy(p_token text, p_item text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u game.users := game.auth(p_token); cost int := case p_item when 'shuffle' then 200 when 'hammer' then 300 end;
begin
  if cost is null then raise exception 'Article inconnu.'; end if;
  update game.users set coins = coins - cost,
    hammer = hammer + case when p_item = 'hammer' then 1 else 0 end,
    shuffle = shuffle + case when p_item = 'shuffle' then 1 else 0 end
    where id = u.id and coins >= cost;
  if not found then raise exception 'Pas assez de pièces.'; end if;
  return game.profile(u.id);
end $$;
revoke all on function public.cb_buy(text, text) from public;
grant execute on function public.cb_buy(text, text) to anon, authenticated;
