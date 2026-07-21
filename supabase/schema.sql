-- Bazario Supabase schema
-- Run this complete file in Supabase Dashboard > SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  icon text,
  subtitle text,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  subtitle text,
  slug text unique,
  brand text,
  sku text not null unique,
  price numeric(12,2) not null check (price >= 0),
  cost numeric(12,2) not null default 0 check (cost >= 0),
  compare_price numeric(12,2) check (compare_price is null or compare_price >= 0),
  stock integer not null default 0 check (stock >= 0),
  unit text not null default 'piece',
  label text,
  short_description text,
  description text,
  image_url text,
  image_position text default 'center',
  gallery jsonb not null default '[]'::jsonb,
  variants jsonb not null default '[]'::jsonb,
  rating numeric(2,1) not null default 5 check (rating between 0 and 5),
  review_count integer not null default 0,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete set null,
  full_name text not null,
  email text not null unique,
  phone text,
  avatar_url text,
  status text not null default 'Active' check (status in ('Active', 'Inactive', 'Blocked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_id uuid references public.customers(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  shipping_address jsonb not null default '{}'::jsonb,
  subtotal numeric(12,2) not null default 0,
  shipping numeric(12,2) not null default 0,
  discount numeric(12,2) not null default 0,
  tax numeric(12,2) not null default 0,
  total numeric(12,2) not null check (total >= 0),
  payment_method text not null default 'cash_on_delivery',
  payment_status text not null default 'Pending' check (payment_status in ('Pending', 'Paid', 'Failed', 'Refunded')),
  status text not null default 'Confirmed' check (status in ('Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled')),
  tracking_number text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null check (unit_price >= 0),
  total numeric(12,2) not null check (total >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  type text not null default 'Percentage' check (type in ('Percentage', 'Fixed')),
  discount_value numeric(12,2) not null check (discount_value >= 0),
  min_spend numeric(12,2) not null default 0,
  usage_limit integer,
  used_count integer not null default 0,
  status text not null default 'Active' check (status in ('Active', 'Inactive', 'Expired')),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  customer_name text not null,
  rating integer not null check (rating between 1 and 5),
  title text,
  comment text,
  status text not null default 'Pending' check (status in ('Pending', 'Approved', 'Rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  image_url text,
  button_text text,
  button_url text,
  location text not null default 'home',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  status text not null default 'Unread' check (status in ('Unread', 'Read', 'Replied')),
  created_at timestamptz not null default now()
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.store_settings (
  id uuid primary key default gen_random_uuid(),
  store_name text not null default 'Bazario',
  store_email text,
  store_phone text,
  store_address text,
  currency text not null default 'USD',
  timezone text not null default 'UTC',
  logo_url text,
  favicon_url text,
  description text,
  social_links jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists products_category_index on public.products(category_id);
create index if not exists products_active_featured_index on public.products(is_active, is_featured);
create index if not exists products_created_index on public.products(created_at desc);
create index if not exists orders_status_index on public.orders(status);
create index if not exists orders_email_index on public.orders(customer_email);
create index if not exists orders_created_index on public.orders(created_at desc);
create index if not exists order_items_order_index on public.order_items(order_id);
create index if not exists reviews_product_index on public.reviews(product_id);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare table_name text;
begin
  foreach table_name in array array['categories','products','admins','customers','orders','coupons','banners','store_settings']
  loop
    execute format('drop trigger if exists set_%I_updated_at on public.%I', table_name, table_name);
    execute format('create trigger set_%I_updated_at before update on public.%I for each row execute function public.set_updated_at()', table_name, table_name);
  end loop;
end $$;

create or replace function public.is_admin(check_user uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(select 1 from public.admins where id = check_user and is_active = true);
$$;

create or replace view public.customer_stats
with (security_invoker = true)
as
select c.id, c.full_name, c.email, c.phone, c.status,
       count(o.id)::integer as order_count,
       coalesce(sum(case when o.status <> 'Cancelled' then o.total else 0 end), 0)::numeric(12,2) as total_spent
from public.customers c
left join public.orders o on o.customer_id = c.id
group by c.id;

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.admins enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.coupons enable row level security;
alter table public.reviews enable row level security;
alter table public.banners enable row level security;
alter table public.messages enable row level security;
alter table public.subscribers enable row level security;
alter table public.store_settings enable row level security;

drop policy if exists "Public reads active categories" on public.categories;
create policy "Public reads active categories" on public.categories for select using (is_active = true);
drop policy if exists "Public reads active products" on public.products;
create policy "Public reads active products" on public.products for select using (is_active = true);
drop policy if exists "Public reads approved reviews" on public.reviews;
create policy "Public reads approved reviews" on public.reviews for select using (status = 'Approved');
drop policy if exists "Public reads active banners" on public.banners;
create policy "Public reads active banners" on public.banners for select using (is_active = true);
drop policy if exists "Public reads store settings" on public.store_settings;
create policy "Public reads store settings" on public.store_settings for select using (true);

drop policy if exists "Admins manage categories" on public.categories;
create policy "Admins manage categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins read admin profiles" on public.admins;
create policy "Admins read admin profiles" on public.admins for select using (id = auth.uid() or public.is_admin());
drop policy if exists "Admins manage customers" on public.customers;
create policy "Admins manage customers" on public.customers for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage orders" on public.orders;
create policy "Admins manage orders" on public.orders for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage order items" on public.order_items;
create policy "Admins manage order items" on public.order_items for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage coupons" on public.coupons;
create policy "Admins manage coupons" on public.coupons for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage reviews" on public.reviews;
create policy "Admins manage reviews" on public.reviews for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage banners" on public.banners;
create policy "Admins manage banners" on public.banners for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage messages" on public.messages;
create policy "Admins manage messages" on public.messages for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage subscribers" on public.subscribers;
create policy "Admins manage subscribers" on public.subscribers for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage store settings" on public.store_settings;
create policy "Admins manage store settings" on public.store_settings for all using (public.is_admin()) with check (public.is_admin());

-- The Node.js API uses the service-role key for customer orders, contact messages,
-- newsletter subscriptions, and all admin mutations. Never expose that key in React.
