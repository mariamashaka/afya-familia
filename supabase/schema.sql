-- Afya Familia: схема Supabase.
-- Выполнить один раз в SQL Editor проекта med-learn (oemyyvlzbagllmqkdhat).
-- Все таблицы лежат в отдельной схеме afya_familia, чтобы не пересекаться с таблицами других приложений.

create schema if not exists afya_familia;

-- Члены семьи. Владелец записи — тот, кто создал её через Google-вход.
create table if not exists afya_familia.members (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  dob date,
  gender text check (gender in ('me', 'ke', 'mtoto-m', 'mtoto-k')),
  weight numeric(5, 2),
  allergy text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Кому дан доступ к члену семьи. Доступ привязан к почте Google.
-- Если человек ещё не заходил в приложение, доступ сработает, как только он войдёт.
create table if not exists afya_familia.member_shares (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references afya_familia.members(id) on delete cascade,
  shared_email text not null check (shared_email = lower(shared_email)),
  permission text not null default 'read' check (permission in ('read', 'write')),
  created_at timestamptz not null default now(),
  unique (member_id, shared_email)
);

alter table afya_familia.members enable row level security;
alter table afya_familia.member_shares enable row level security;

-- Вспомогательные функции. security definer нужен, чтобы политики не зацикливались друг на друга.
create or replace function afya_familia.jwt_email() returns text
language sql stable as $$
  select lower(coalesce(auth.jwt() ->> 'email', ''))
$$;

create or replace function afya_familia.is_owner(mid uuid) returns boolean
language sql stable security definer set search_path = afya_familia, public as $$
  select exists (select 1 from afya_familia.members m where m.id = mid and m.owner_id = auth.uid())
$$;

create or replace function afya_familia.can_read(mid uuid) returns boolean
language sql stable security definer set search_path = afya_familia, public as $$
  select afya_familia.is_owner(mid) or exists (
    select 1 from afya_familia.member_shares s
    where s.member_id = mid and s.shared_email = afya_familia.jwt_email()
  )
$$;

create or replace function afya_familia.can_write(mid uuid) returns boolean
language sql stable security definer set search_path = afya_familia, public as $$
  select afya_familia.is_owner(mid) or exists (
    select 1 from afya_familia.member_shares s
    where s.member_id = mid and s.shared_email = afya_familia.jwt_email() and s.permission = 'write'
  )
$$;

-- Члены семьи: видят все, у кого есть доступ; менять могут владелец и те, у кого право 'write'.
create policy members_select on afya_familia.members for select using (afya_familia.can_read(id));
create policy members_insert on afya_familia.members for insert with check (owner_id = auth.uid());
create policy members_update on afya_familia.members for update
  using (afya_familia.can_write(id)) with check (afya_familia.can_write(id));
create policy members_delete on afya_familia.members for delete using (afya_familia.is_owner(id));

-- Доступы: управляет только владелец.
create policy shares_owner on afya_familia.member_shares for all
  using (afya_familia.is_owner(member_id)) with check (afya_familia.is_owner(member_id));

-- Права для вошедших пользователей. Анонимным ничего не даём.
grant usage on schema afya_familia to authenticated;
grant select, insert, update, delete on afya_familia.members to authenticated;
grant select, insert, update, delete on afya_familia.member_shares to authenticated;
grant execute on all functions in schema afya_familia to authenticated;

-- После выполнения: Settings → API → Exposed schemas должен включать afya_familia.
