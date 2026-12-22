-- ============================================================
--  OSL WATERPROOFING SOLUTION & CHEMICALS — SUPABASE SCHEMA
--  Run this in: Supabase Dashboard → SQL Editor → Run
-- ============================================================

-- Enable UUID extension
create extension if not exists "pgcrypto";

-- ── WEBSITE CONTENT ──────────────────────────────────────────

create table if not exists company (
  id          uuid primary key default gen_random_uuid(),
  name        text default 'OSL Waterproofing Solution & Chemicals',
  tagline     text default 'Leading Waterproofing Solutions in Patna',
  about       text,
  vision      text,
  mission     text,
  phone1      text default '+91-7070996655',
  phone2      text default '+91-8521703311',
  email       text default 'omshreelakshmipati@gmail.com',
  address     text,
  founded     text default '2014',
  projects    text default '500+',
  clients     text default '300+',
  experience  text default '10+',
  updated_at  timestamptz default now()
);

create table if not exists hero_slides (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  subtitle    text,
  sort_order  int default 0,
  created_at  timestamptz default now()
);

create table if not exists site_products (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text,
  category    text,
  image_url   text,
  sort_order  int default 0,
  created_at  timestamptz default now()
);

create table if not exists services (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  icon        text default '🔧',
  description text,
  sort_order  int default 0,
  created_at  timestamptz default now()
);

create table if not exists testimonials (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  role        text,
  text        text,
  rating      int default 5,
  created_at  timestamptz default now()
);

create table if not exists site_projects (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text,
  icon        text default '🏠',
  sort_order  int default 0
);

-- Case studies shown on /projects and /projects/[slug]
create table if not exists projects (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  title         text not null,
  location      text,
  problem       text,
  solution      text,
  materials_used text,
  image_urls    text[] default '{}',
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- ── BUSINESS ─────────────────────────────────────────────────

create table if not exists clients (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  phone       text,
  email       text,
  address     text,
  type        text default 'Residential',
  join_date   date default current_date,
  notes       text,
  created_at  timestamptz default now()
);

-- Inventory = products with stock quantity + images
create table if not exists inventory (
  id               uuid primary key default gen_random_uuid(),
  name             text not null,
  price            numeric(10,2) default 0,
  unit             text default 'sqft',
  stock_qty        numeric(10,2) default 0,
  low_stock_alert  numeric(10,2) default 10,
  image_url        text,
  category         text,
  created_at       timestamptz default now()
);

create table if not exists orders (
  id          uuid primary key default gen_random_uuid(),
  invoice_no  text unique not null,
  client_id   uuid references clients(id) on delete set null,
  date        date default current_date,
  due_date    date,
  status      text default 'Pending',
  notes       text,
  paid        boolean default false,
  created_at  timestamptz default now()
);

create table if not exists order_items (
  id            uuid primary key default gen_random_uuid(),
  order_id      uuid references orders(id) on delete cascade,
  inventory_id  uuid references inventory(id) on delete set null,
  name          text not null,
  qty           numeric(10,2) not null,
  price         numeric(10,2) not null
);

-- Inventory audit trail — every stock movement logged here
create table if not exists inventory_transactions (
  id            uuid primary key default gen_random_uuid(),
  inventory_id  uuid references inventory(id) on delete cascade,
  order_id      uuid references orders(id) on delete set null,
  type          text not null,  -- 'deduct' | 'restock' | 'adjust'
  qty           numeric(10,2) not null,
  stock_before  numeric(10,2),
  stock_after   numeric(10,2),
  note          text,
  created_at    timestamptz default now()
);

create table if not exists employees (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  phone       text,
  email       text,
  role        text default 'Waterproofing Technician',
  salary      numeric(10,2) default 0,
  join_date   date default current_date,
  bank        text,
  account_no  text,
  ifsc        text,
  created_at  timestamptz default now()
);

create table if not exists salaries (
  id          uuid primary key default gen_random_uuid(),
  emp_id      uuid references employees(id) on delete cascade,
  month       text not null,
  year        int not null,
  amount      numeric(10,2) not null,
  paid        boolean default false,
  paid_date   date,
  mode        text,
  created_at  timestamptz default now(),
  unique(emp_id, month, year)
);

create table if not exists blogs (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text unique not null,
  content     text,
  youtube_url text,
  image_url   text,
  meta_title  text,
  meta_desc   text,
  published   boolean default true,
  created_at  timestamptz default now()
);
-- Inquiries
create table if not exists inquiries (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  phone       text,
  email       text,
  service     text,
  message     text,
  status      text default 'New',
  created_at  timestamptz default now()
);

-- ── STORAGE BUCKET ────────────────────────────────────────────
-- Run this separately in Supabase Dashboard → Storage → Create bucket
-- Name: product-images | Public: true

-- ── ROW LEVEL SECURITY ────────────────────────────────────────
-- For now: allow all (add auth later)
alter table company               enable row level security;
alter table hero_slides           enable row level security;
alter table site_products         enable row level security;
alter table services              enable row level security;
alter table testimonials          enable row level security;
alter table site_projects         enable row level security;
alter table projects              enable row level security;
alter table clients               enable row level security;
alter table inventory             enable row level security;
alter table orders                enable row level security;
alter table order_items           enable row level security;
alter table inventory_transactions enable row level security;
alter table employees             enable row level security;
alter table salaries              enable row level security;
alter table blogs                 enable row level security;

-- Public read for website content
create policy "public read company"        on company        for select using (true);
create policy "public read hero_slides"    on hero_slides    for select using (true);
create policy "public read site_products"  on site_products  for select using (true);
create policy "public read blogs"          on blogs          for select using (published = true);
create policy "public read services"       on services       for select using (true);
create policy "public read testimonials"   on testimonials   for select using (true);
create policy "public read site_projects"  on site_projects  for select using (true);
drop policy if exists "public read projects" on projects;
create policy "public read projects"       on projects       for select using (true);

-- Authenticated access for all tables
create policy "auth all company"                   on company                  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all hero_slides"               on hero_slides              for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all site_products"             on site_products            for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all services"                  on services                 for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all testimonials"              on testimonials             for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all site_projects"             on site_projects            for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
drop policy if exists "auth all projects" on projects;
create policy "auth all projects"                  on projects                 for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all clients"                   on clients                  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all inventory"                 on inventory                for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all orders"                    on orders                   for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all order_items"               on order_items              for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all inventory_transactions"    on inventory_transactions   for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all employees"                 on employees                for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all salaries"                  on salaries                 for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "auth all blogs"                     on blogs                    for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Inquiries policies
alter table inquiries enable row level security;
create policy "public insert inquiries"            on inquiries                for insert with check (true);
create policy "auth all inquiries"                 on inquiries                for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- ── SEED DATA ─────────────────────────────────────────────────

insert into company (name, tagline, about, vision, mission, phone1, phone2, email, address, founded, projects, clients, experience)
values (
  'OSL Waterproofing Solution & Chemicals',
  'Leading Waterproofing Solutions in Patna',
  'Founded in 2014, OSL Waterproofing Solution & Chemicals has rapidly grown into a trusted name in the waterproofing industry. We specialize in innovative and reliable waterproofing solutions tailored to meet the unique needs of each client.',
  'To be the premier provider of innovative waterproofing solutions, setting industry standards through quality, innovation, and customer satisfaction.',
  'Deliver exceptional waterproofing services that exceed client expectations through top-tier solutions ensuring long-term protection and durability.',
  '+91-7070996655', '+91-8521703311', 'omshreelakshmipati@gmail.com',
  'Khemnichak, East Lakshmi Nagar, Ramkrishan Nagar, Patna, Bihar',
  '2014', '500+', '300+', '10+'
);

insert into hero_slides (title, subtitle, sort_order) values
  ('Roof Waterproofing Contractors',   'Premium protection for your rooftop',       1),
  ('Toilet Waterproofing Contractors', 'Moisture-free bathrooms guaranteed',         2),
  ('Kitchen Waterproofing Solutions',  'Keep your kitchen safe & dry',               3),
  ('Bathroom Waterproofing',           'Seal every drop, every crack',               4),
  ('Brick Bat Coba Waterproofing',     'Traditional strength, modern technology',    5);

insert into services (name, icon, description, sort_order) values
  ('Retaining Wall',          '🧱', 'Complete waterproofing and protective coating for retaining structures.', 1),
  ('Water Tank',              '💧', 'Food-safe waterproofing for overhead and underground water storage tanks.', 2),
  ('Swimming Pool',           '🏊', 'Specialized pool waterproofing with anti-algae and chemical-resistant finishes.', 3),
  ('Sika India Construction', '🏗️', 'Comprehensive construction chemical solutions for large-scale projects.', 4),
  ('Building Waterproofing',  '🏢', 'End-to-end waterproofing for residential and commercial buildings.', 5),
  ('Basement Waterproofing',  '🏠', 'Negative and positive side waterproofing for below-grade structures.', 6),
  ('Water Tank Contracting',  '⚙️', 'Full contracting for water tank construction and waterproofing.', 7);

insert into testimonials (name, role, text, rating) values
  ('Vikash Kumar',    'Homeowner',          'I hired OSL Waterproofing for my basement and couldn''t be happier. Professional, efficient, and every corner sealed perfectly. No water issues even during heavy rains!', 5),
  ('Ravi Singh',      'Architect',          'As an architect I need reliable partners. OSL Waterproofing Solution & Chemicals consistently delivers top-quality waterproofing. Their expertise and attention to detail are unmatched.', 5),
  ('Manjunath Varma', 'Commercial Owner',   'We needed a robust solution for our building and they exceeded expectations. Their customized approach has kept our premises dry and protected. Highly recommend!', 5),
  ('Ravindra Rai',    'Property Developer', 'Our go-to partner for multiple developments. Innovative techniques, quality materials, always on time and within budget.', 5);

insert into site_projects (name, description, icon, sort_order) values
  ('Residential House',  'For new builds, our waterproofing ensures your structure is protected from the start.', '🏡', 1),
  ('Individual Houses',  'Tailored waterproofing services addressing the unique needs of your home.', '🏠', 2),
  ('Corporate Building', 'Protecting large-scale commercial properties for a secure business environment.', '🏢', 3),
  ('Schools',            'Waterproofing roofs and ceilings for a safe and healthy environment.', '🏫', 4),
  ('Hospitals',          'Crucial waterproofing maintaining a safe, hygienic, structurally sound facility.', '🏥', 5);

insert into site_products (name, description, category, sort_order) values
  ('Sika Latex SBR',       'High-performance latex bonding agent for concrete and mortar.', 'Adhesive', 1),
  ('Sika Latex Power',     'Enhanced polymer latex for superior waterproofing in demanding environments.', 'Waterproofing', 2),
  ('Sika Grout-214',       'Non-shrink, cementitious precision grout for structural applications.', 'Grout', 3),
  ('Sika Hardener',        'Surface hardener for increased abrasion resistance on concrete floors.', 'Hardener', 4),
  ('Sika Admixture',       'Concrete admixture for improved workability and waterproofing performance.', 'Admixture', 5),
  ('Fiberglass Mesh',      'Reinforcement mesh for waterproofing membranes and render systems.', 'Reinforcement', 6),
  ('Cico Tapecrete',       'Ready-mix waterproof plaster for wet area applications.', 'Plaster', 7),
  ('UltraTech Hi Flex',    'Flexible polymer modified mortar for tile fixing in wet areas.', 'Adhesive', 8),
  ('GP2 Fosroc',           'Two-component polyurethane grout for precision filling and sealing.', 'Grout', 9),
  ('Fosroc Admixture',     'Concrete admixture for enhanced durability and waterproofing.', 'Admixture', 10),
  ('Bonding Agents',       'Multi-purpose bonding agents for improved adhesion on various substrates.', 'Adhesive', 11),
  ('Sika Sikalatex Power', 'Premium latex compound for crack bridging and flexible waterproofing.', 'Waterproofing', 12);

insert into inventory (name, price, unit, stock_qty, low_stock_alert, category) values
  ('Roof Waterproofing Service',     45,   'sqft',  0,    0,  'Service'),
  ('Bathroom Waterproofing Service', 55,   'sqft',  0,    0,  'Service'),
  ('Basement Waterproofing Service', 65,   'sqft',  0,    0,  'Service'),
  ('Water Tank Waterproofing',       8000, 'job',   0,    0,  'Service'),
  ('Swimming Pool Waterproofing',    120,  'sqft',  0,    0,  'Service'),
  ('Sika Latex SBR (20L)',           2800, 'can',   50,   5,  'Chemical'),
  ('Sika Latex Power (20L)',         3200, 'can',   30,   5,  'Chemical'),
  ('Fiberglass Mesh (50m)',          1200, 'roll',  20,   3,  'Material'),
  ('Labour Charges',                 500,  'day',   0,    0,  'Labour'),
  ('Site Visit / Inspection',        500,  'visit', 0,    0,  'Service');

insert into employees (name, phone, email, role, salary, join_date, bank, account_no, ifsc) values
  ('Ramesh Kumar',  '9011223344', 'ramesh@gmail.com',  'Site Supervisor',           22000, '2020-06-01', 'SBI', 'XXXX1234', 'SBIN0001234'),
  ('Suresh Paswan', '9022334455', 'suresh@gmail.com',  'Waterproofing Technician',  18000, '2021-03-15', 'PNB', 'XXXX5678', 'PUNB0005678'),
  ('Mohan Sharma',  '9033445566', 'mohan@gmail.com',   'Helper',                    14000, '2022-01-10', 'BOI', 'XXXX9012', 'BKID0009012'),
  ('Anil Yadav',    '9044556677', 'anil@gmail.com',    'Driver',                    16000, '2021-08-20', 'SBI', 'XXXX3456', 'SBIN0003456');

insert into clients (name, phone, email, address, type, join_date, notes) values
  ('Vikash Kumar',    '9876543210', 'vikash@gmail.com',   'Boring Road, Patna',      'Residential', '2024-03-15', 'Prefers WhatsApp'),
  ('Ravi Singh',      '9871234560', 'ravi.arch@gmail.com','Kankarbagh, Patna',       'Commercial',  '2024-05-20', 'Architect – multiple projects'),
  ('Manjunath Varma', '9812345670', 'mvarma@corp.com',    'Bailey Road, Patna',      'Corporate',   '2024-01-10', 'Corporate account'),
  ('Ravindra Rai',    '9801234567', 'ravindra@gmail.com', 'Rajendra Nagar, Patna',  'Residential', '2023-11-05', 'Property developer');


-- ============================================================
-- ADD QUOTE AND WARRANTY FIELDS
-- ============================================================
alter table inquiries add column if not exists quoted_price numeric(10,2);
alter table inquiries add column if not exists quoted_warranty text;

alter table clients add column if not exists quoted_price numeric(10,2);
alter table clients add column if not exists quoted_warranty text;

alter table orders add column if not exists warranty text;

-- ============================================================
-- STORAGE BUCKET: product-images
-- ============================================================
insert into storage.buckets (id, name, public) 
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Allow public uploads" on storage.objects;
drop policy if exists "Allow public updates" on storage.objects;
drop policy if exists "Allow public deletes" on storage.objects;
drop policy if exists "Allow public reads" on storage.objects;

create policy "Allow public uploads" on storage.objects for insert to public with check (bucket_id = 'product-images');
create policy "Allow public updates" on storage.objects for update to public using (bucket_id = 'product-images');
create policy "Allow public deletes" on storage.objects for delete to public using (bucket_id = 'product-images');
create policy "Allow public reads" on storage.objects for select to public using (bucket_id = 'product-images');

-- ============================================================
-- ADD TAX INVOICE FIELDS
-- ============================================================
alter table company add column if not exists gstin text default '10AFDP00092A1ZB';
alter table company add column if not exists state text default '10-Bihar';

alter table clients add column if not exists gstin text;
alter table clients add column if not exists state text default '10-Bihar';

alter table inventory add column if not exists hsn text;

alter table orders add column if not exists place_of_supply text default '10-Bihar';

alter table order_items add column if not exists hsn text;
alter table order_items add column if not exists unit text;
