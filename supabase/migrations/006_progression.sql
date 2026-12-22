-- Prime de première réussite : 10 (difficile), 20 (super difficile), 100 (gardien de chapitre). Même règle que bonusOf() dans public/world.js.
create or replace function game.level_bonus(p_level int) returns int language sql immutable set search_path = '' as $$
  select case when p_level % 20 = 0 then 100 when p_level < 20 then 0 when p_level % 20 = 17 then 20 when p_level % 20 in (7, 13) then 10 else 0 end $$;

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
    + case when old is null then game.level_bonus(p_level) else 0 end where id = u.id;
  return game.profile(u.id);
end $$;
