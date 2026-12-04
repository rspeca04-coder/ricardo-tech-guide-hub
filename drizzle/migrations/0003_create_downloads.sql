create table public.downloads (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('driver', 'iso')),
  brand text not null,
  title text not null,
  info text not null default '',
  description text not null default '',
  url text not null,
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
grant select on public.downloads to anon;
grant select, insert, update, delete on public.downloads to authenticated;
grant all on public.downloads to service_role;
alter table public.downloads enable row level security;
create index downloads_category_order_idx on public.downloads (category, sort_order);
create policy "Anyone can read active downloads"
on public.downloads for select to anon
using (active);
create policy "Visitors and admins can read downloads"
on public.downloads for select to authenticated
using (active or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can insert downloads"
on public.downloads for insert to authenticated
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can update downloads"
on public.downloads for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can delete downloads"
on public.downloads for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
insert into public.downloads (category, brand, title, info, description, url, sort_order) values
('driver', 'Realtek', 'Áudio HD (Windows 10/11)', '≈ 300 MB', '', 'https://www.realtek.com/Download/List?cate_id=593&menu_id=298', 1),
('driver', 'Realtek', 'Placa de rede Ethernet', '≈ 10 MB', '', 'https://www.realtek.com/Download/List?cate_id=584&menu_id=296', 2),
('driver', 'NVIDIA', 'GeForce (placa de vídeo)', '≈ 700 MB', '', 'https://www.nvidia.com.br/drivers', 1),
('driver', 'AMD', 'Adrenalin (vídeo e chipset)', '≈ 600 MB', '', 'https://www.amd.com/pt/support', 1),
('driver', 'Intel', 'Assistente de driver Intel', '≈ 3 MB', '', 'https://www.intel.com.br/content/www/br/pt/download-center/detect.html', 1),
('driver', 'Intel', 'Wi-Fi e Bluetooth', '≈ 50 MB', '', 'https://www.intel.com.br/content/www/br/pt/download-center/wireless.html', 2),
('iso', 'Windows', 'Windows 11', '64-bit · ≈ 5,5 GB', 'Versão mais recente do Windows. Requer TPM 2.0 e processador compatível.', 'https://www.microsoft.com/pt-br/software-download/windows11', 1),
('iso', 'Windows', 'Windows 10', '64-bit · ≈ 5 GB', 'Estável e compatível com a maioria dos computadores. Ideal para máquinas mais antigas.', 'https://www.microsoft.com/pt-br/software-download/windows10', 2),
('iso', 'Linux', 'Linux Mint', 'Gratuito · ≈ 2,5 GB', 'Sistema leve e gratuito, perfeito para dar vida nova a computadores antigos.', 'https://linuxmint.com/download.php', 3),
('iso', 'Linux', 'Ubuntu', 'Gratuito · ≈宜 5 GB', 'Distribuição Linux popular, com visual moderno e grande suporte da comunidade.', 'https://ubuntu.com/download/desktop', 4);