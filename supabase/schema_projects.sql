-- Projects table — dynamic, user-managed
create table public.projects (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  name       text not null,
  module     text not null check (module in ('trabajo', 'personal')),
  position   integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

create policy "Users see own projects"    on public.projects for select using (auth.uid() = user_id);
create policy "Users insert own projects" on public.projects for insert with check (auth.uid() = user_id);
create policy "Users update own projects" on public.projects for update using (auth.uid() = user_id);
create policy "Users delete own projects" on public.projects for delete using (auth.uid() = user_id);

create index projects_user_module on public.projects (user_id, module, position);

-- Seed default projects for existing users (run manually or after signup trigger)
-- INSERT INTO public.projects (user_id, name, module, position) VALUES
--   ('<your-user-id>', 'Finca TDB',        'trabajo', 0),
--   ('<your-user-id>', 'Cazul Fungi',       'trabajo', 1),
--   ('<your-user-id>', 'Finca RF',          'trabajo', 2),
--   ('<your-user-id>', 'General / Empresa', 'trabajo', 3);
