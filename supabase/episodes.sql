-- Afya Familia: эпизоды болезней (острые и хронические).
-- Выполнить один раз в SQL Editor проекта med-learn, после schema.sql.
-- Одна строка = один эпизод. Пока ended_at пустой, эпизод считается текущим и попадает в сводку.

create table if not exists afya_familia.illness_episodes (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references afya_familia.members(id) on delete cascade,
  kind text not null default 'acute' check (kind in ('acute', 'chronic')),
  title text not null default '',
  data jsonb not null default '{}'::jsonb,
  started_at date not null default current_date,
  ended_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table afya_familia.illness_episodes enable row level security;

-- Читать могут владелец и те, кому дали доступ; менять — владелец и те, у кого право 'write'.
create policy episodes_select on afya_familia.illness_episodes for select
  using (afya_familia.can_read(member_id));
create policy episodes_insert on afya_familia.illness_episodes for insert
  with check (afya_familia.can_write(member_id));
create policy episodes_update on afya_familia.illness_episodes for update
  using (afya_familia.can_write(member_id)) with check (afya_familia.can_write(member_id));
create policy episodes_delete on afya_familia.illness_episodes for delete
  using (afya_familia.can_write(member_id));

grant select, insert, update, delete on afya_familia.illness_episodes to authenticated;
