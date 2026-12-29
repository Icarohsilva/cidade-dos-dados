-- Cidade dos Dados: contas, progresso e ranking. Projeto Supabase dividido com outros jogos: tudo aqui vive no esquema "cidade".
-- As tabelas são fechadas. O jogo só usa as funções public.cdd_*, que conferem quem está logado.
create schema if not exists cidade;
revoke all on schema cidade from public, anon, authenticated;

create table cidade.perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  apelido text not null check (char_length(apelido) between 3 and 16 and apelido ~ '^[A-Za-z0-9À-ÖØ-öø-ÿ][A-Za-z0-9À-ÖØ-öø-ÿ _.-]*$'),
  chave text not null unique check (chave ~ '^[a-z0-9]{3,16}$'),
  criado timestamptz not null default now()
);
create table cidade.progressos (
  id uuid primary key references cidade.perfis(id) on delete cascade,
  dados jsonb not null,
  versao int not null default 1,
  salvo timestamptz not null default now()
);
create table cidade.cadastros (ip text not null, quando timestamptz not null default now());
create index cadastros_ip on cidade.cadastros (ip, quando);
alter table cidade.perfis enable row level security;
alter table cidade.progressos enable row level security;
alter table cidade.cadastros enable row level security;
revoke all on all tables in schema cidade from public, anon, authenticated;

-- apelido sem acento, espaço nem maiúscula: "João P." e "joao p" são o mesmo
create function cidade.chave_de(a text) returns text language sql immutable set search_path = '' as $$
  select regexp_replace(translate(lower(a), 'áàâãäéèêëíìîïóòôõöúùûüçñ', 'aaaaaeeeeiiiiooooouuuucn'), '[^a-z0-9]', '', 'g') $$;

create function cidade.n(j jsonb) returns numeric language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(j) = 'number' then (j #>> '{}')::numeric else 0 end $$;

-- um dia de estudo por linha, com teto contra número absurdo
create function cidade.dias(p jsonb) returns table (dia date, minutos numeric, fora numeric, tot numeric, certas numeric)
language sql stable set search_path = '' as $$
  select x.dia, least(greatest(cidade.n(x.v->'s'), 0) / 60, 600), least(greatest(cidade.n(x.v->'f'), 0), 600), least(greatest(cidade.n(x.v->'tot'), 0), 1500),
         least(greatest(cidade.n(x.v->'ok'), 0), least(greatest(cidade.n(x.v->'tot'), 0), 1500))
  from (select case when e.key ~ '^20[2-4][0-9]-[01][0-9]-[0-3][0-9]$' and pg_input_is_valid(e.key, 'date') then e.key::date end dia, e.value v
        from jsonb_each(case when jsonb_typeof(p->'d') = 'object' then p->'d' else '{}'::jsonb end) e) x
  where x.dia is not null and jsonb_typeof(x.v) = 'object' $$;

-- quem sou eu, com o progresso guardado
create function public.cdd_eu() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce((select jsonb_build_object('apelido', p.apelido, 'versao', coalesce(g.versao, 0), 'dados', g.dados)
    from cidade.perfis p left join cidade.progressos g on g.id = p.id where p.id = (select auth.uid())), '{}'::jsonb) $$;

-- cria o perfil de um usuário (uso interno)
create function cidade.novo_perfil(u uuid, a text) returns text language plpgsql set search_path = '' as $$
begin
  a := btrim(regexp_replace(coalesce(a, ''), '\s+', ' ', 'g'));
  if u is null then return 'sem_login'; end if;
  if char_length(a) not between 3 and 16 or a !~ '^[A-Za-z0-9À-ÖØ-öø-ÿ][A-Za-z0-9À-ÖØ-öø-ÿ _.-]*$' or cidade.chave_de(a) !~ '^[a-z0-9]{3,16}$' then return 'apelido_invalido'; end if;
  if exists (select 1 from cidade.perfis where id = u) then return 'ja_tem'; end if;
  insert into cidade.perfis (id, apelido, chave) values (u, a, cidade.chave_de(a));
  return 'ok';
exception when unique_violation then return 'apelido_usado';
end $$;

-- quem entrou com Google escolhe o apelido uma vez
create function public.cdd_apelido(a text) returns text language sql security definer set search_path = '' as $$
  select cidade.novo_perfil((select auth.uid()), a) $$;

-- salva se ninguém salvou antes de outro aparelho; se salvou, devolve o que está guardado para o jogo juntar
create function public.cdd_salva(p jsonb, v int) returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); n int; r cidade.progressos;
begin
  if u is null or not exists (select 1 from cidade.perfis where id = u) then raise exception 'sem_perfil'; end if;
  if p is null or jsonb_typeof(p) <> 'object' or p->>'v' is distinct from '1' or jsonb_typeof(p->'q') is distinct from 'object' then raise exception 'progresso_invalido'; end if;
  if octet_length(p::text) > 400000 then raise exception 'progresso_grande'; end if;
  insert into cidade.progressos (id, dados) select u, p where v = 0 on conflict (id) do nothing returning versao into n;
  if n is null then update cidade.progressos set dados = p, versao = versao + 1, salvo = now() where id = u and versao = v returning versao into n; end if;
  if n is not null then return jsonb_build_object('ok', true, 'versao', n); end if;
  select * into r from cidade.progressos where id = u;
  return jsonb_build_object('ok', false, 'versao', coalesce(r.versao, 0), 'dados', r.dados);
end $$;

-- ranking: só para quem tem conta no jogo. Pontos da semana (desde segunda): 10 por acerto, 1 por minuto jogado (até 240 por dia) e 20 por dia com 20 minutos.
-- Só conta o tempo dentro do jogo; o "+15 min" de fora vale apenas para os dias seguidos, como na tela Meu dia.
create function public.cdd_ranking() returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare u uuid := auth.uid(); h date := (now() at time zone 'America/Sao_Paulo')::date; s date := date_trunc('week', now() at time zone 'America/Sao_Paulo')::date;
begin
  if u is null or not exists (select 1 from cidade.perfis where id = u) then raise exception 'sem_perfil'; end if;
  return jsonb_build_object('semana', s, 'gente', (select coalesce(jsonb_agg(to_jsonb(x) - 'id' || jsonb_build_object('eu', x.id = u) order by x.pontos desc, x.minutos desc, x.apelido), '[]'::jsonb) from (
    select p.id, p.apelido, coalesce(t.pontos, 0) pontos, coalesce(t.minutos, 0) minutos, coalesce(t.acerto, null) acerto, coalesce(q.seguidos, 0) seguidos
    from cidade.perfis p left join cidade.progressos g on g.id = p.id
    left join lateral (select round(sum(case when d.dia between s and h then d.certas * 10 + least(d.minutos, 240) + case when d.minutos >= 20 then 20 else 0 end else 0 end))::int pontos,
        round(sum(d.minutos))::int minutos, case when sum(d.tot) >= 10 then round(100 * sum(d.certas) / sum(d.tot))::int end acerto from cidade.dias(g.dados) d where d.dia <= h) t on true
    left join lateral (select count(*)::int seguidos from (select d.dia, (f.fim - d.dia) - (row_number() over (order by d.dia desc) - 1) furo
        from cidade.dias(g.dados) d, (select max(e.dia) fim from cidade.dias(g.dados) e where e.minutos + e.fora >= 20 and e.dia <= h) f
        where d.minutos + d.fora >= 20 and d.dia <= h and f.fim >= h - 1) z where z.furo = 0) q on true
    order by 3 desc, 4 desc, 2 limit 200) x));
end $$;

-- apaga perfil e progresso. O usuário de apelido e senha some junto; o do Google só perde o que é deste jogo.
create function public.cdd_apaga() returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin
  if u is null then return; end if;
  delete from cidade.perfis where id = u;
  delete from auth.users where id = u and email like '%@cidade-dos-dados.invalid';
end $$;

-- usadas só pela função "cidade-entrar", com a chave de serviço
create function public.cdd_srv_livre(a text, ip text) returns text language plpgsql security definer set search_path = '' as $$
begin
  if cidade.chave_de(a) !~ '^[a-z0-9]{3,16}$' then return 'apelido_invalido'; end if;
  delete from cidade.cadastros where quando < now() - interval '1 day';
  if (select count(*) from cidade.cadastros c where c.ip = cdd_srv_livre.ip and quando > now() - interval '1 hour') >= 15 then return 'devagar'; end if;
  insert into cidade.cadastros (ip) values (cdd_srv_livre.ip);
  if exists (select 1 from cidade.perfis where chave = cidade.chave_de(a)) then return 'apelido_usado'; end if;
  return 'chave:' || cidade.chave_de(a);
end $$;
create function public.cdd_srv_perfil(u uuid, a text) returns text language sql security definer set search_path = '' as $$ select cidade.novo_perfil(u, a) $$;

revoke all on all functions in schema cidade from public, anon, authenticated;
revoke all on function public.cdd_eu(), public.cdd_apelido(text), public.cdd_salva(jsonb, int), public.cdd_ranking(), public.cdd_apaga(), public.cdd_srv_livre(text, text), public.cdd_srv_perfil(uuid, text) from public, anon, authenticated;
grant execute on function public.cdd_eu(), public.cdd_apelido(text), public.cdd_salva(jsonb, int), public.cdd_ranking(), public.cdd_apaga() to authenticated;
grant execute on function public.cdd_srv_livre(text, text), public.cdd_srv_perfil(uuid, text) to service_role;
