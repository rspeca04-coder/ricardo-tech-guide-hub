create table public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  youtube_url text not null default '',
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
grant select on public.videos to anon;
grant select, insert, update, delete on public.videos to authenticated;
grant all on public.videos to service_role;
alter table public.videos enable row level security;
create index videos_sort_order_idx on public.videos (sort_order);
create policy "Anyone can read active videos"
on public.videos for select to anon
using (active);
create policy "Visitors and admins can read videos"
on public.videos for select to authenticated
using (active or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can insert videos"
on public.videos for insert to authenticated
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can update videos"
on public.videos for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can delete videos"
on public.videos for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
insert into public.videos (title, description, youtube_url, sort_order) values
('Como criar um pendrive bootável', 'Passo a passo para gravar o Windows no pendrive e preparar o computador para formatação.', '', 1),
('Como deixar o Windows mais rápido', 'Ajustes simples de inicialização e limpeza de arquivos que melhoram o desempenho no dia a dia.', '', 2),
('Como atualizar drivers com segurança', 'Veja como identificar seu equipamento e instalar os drivers oficiais sem riscos.', '', 3);