create table public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (platform in ('instagram', 'facebook')),
  label text not null,
  url text not null,
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
grant select on public.social_links to anon;
grant select, insert, update, delete on public.social_links to authenticated;
grant all on public.social_links to service_role;
alter table public.social_links enable row level security;
create index social_links_platform_order_idx on public.social_links (platform, sort_order);
create policy "Anyone can read active social links"
on public.social_links for select to anon
using (active);
create policy "Visitors and admins can read social links"
on public.social_links for select to authenticated
using (active or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can insert social links"
on public.social_links for insert to authenticated
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can update social links"
on public.social_links for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can delete social links"
on public.social_links for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
insert into public.social_links (platform, label, url, sort_order) values
('instagram', 'Instagram 1', 'https://instagram.com/tecno.fix', 1),
('instagram', 'Instagram 2', 'https://instagram.com/tecno.fix2', 2),
('facebook', 'Facebook 1', 'https://facebook.com/TecnoFix', 1),
('facebook', 'Facebook 2', 'https://facebook.com/TecnoFix2', 2);