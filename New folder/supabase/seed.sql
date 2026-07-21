-- Run after schema.sql. Safe to run again.

insert into public.categories (name, slug, icon, subtitle, sort_order) values
  ('Fashion', 'fashion', 'Shirt', '1,300+ items', 1),
  ('Electronics', 'electronics', 'Headphones', '980+ items', 2),
  ('Beauty', 'beauty', 'Sparkles', '650+ items', 3),
  ('Home & Living', 'home-living', 'Lamp', '850+ items', 4),
  ('Gifts', 'gifts', 'Gift', '430+ items', 5)
on conflict (slug) do update set name = excluded.name, icon = excluded.icon, subtitle = excluded.subtitle, sort_order = excluded.sort_order;

insert into public.products
  (category_id, name, subtitle, slug, brand, sku, price, compare_price, stock, label, short_description, description, image_url, image_position, rating, review_count, is_featured)
values
  ((select id from public.categories where slug='electronics'), 'Sony WH-1000XM5', 'Wireless Headphones', 'sony-wh-1000xm5', 'Sony', 'BZP1001', 279.99, 399.99, 45, '-30%', 'Industry-leading wireless headphones', 'Industry-leading noise cancellation with exceptional sound quality and all-day comfort.', '/assets/category-collection.png', '24% center', 4.8, 256, true),
  ((select id from public.categories where slug='electronics'), 'Fossil Gen 6 Smartwatch', 'Stainless Steel', 'fossil-gen-6', 'Fossil', 'BZP1002', 169.99, 199.99, 60, '-15%', 'Polished everyday smartwatch', 'Health tracking, notifications and a timeless steel case.', '/assets/sale-products.png', '78% center', 4.9, 98, true),
  ((select id from public.categories where slug='fashion'), 'Nike Air Max 270', 'Men''s Shoes', 'nike-air-max-270', 'Nike', 'BZP1003', 129.99, 149.99, 80, 'New', 'Lightweight everyday sneakers', 'Responsive cushioning and a sculpted streetwear profile.', '/assets/hero-products.png', '67% center', 4.7, 172, true),
  ((select id from public.categories where slug='fashion'), 'Michael Kors Handbag', 'Jet Set Travel Tote', 'michael-kors-handbag', 'Michael Kors', 'BZP1004', 149.99, 179.99, 35, '-15%', 'Structured travel tote', 'Refined hardware, generous storage and effortless everyday style.', '/assets/hero-products.png', '88% center', 4.8, 89, true),
  ((select id from public.categories where slug='home-living'), 'Dyson Purifier Cool™', 'Air Purifier Fan', 'dyson-purifier-cool', 'Dyson', 'BZP1005', 429.99, 469.99, 25, 'New', 'Quiet modern air purifier', 'Designed to circulate cleaner air throughout your living space.', '/assets/category-collection.png', '74% center', 4.6, 74, true),
  ((select id from public.categories where slug='electronics'), 'Apple AirPods Pro', '2nd Generation', 'apple-airpods-pro', 'Apple', 'BZP1006', 249.00, 279.00, 75, 'Hot', 'Adaptive wireless audio', 'Immersive sound, adaptive audio and a comfortable fit.', '/assets/sale-products.png', '96% center', 4.8, 310, false),
  ((select id from public.categories where slug='fashion'), 'Levi''s Denim Jacket', 'Classic Trucker', 'levis-denim-jacket', 'Levi''s', 'BZP1007', 89.99, 109.99, 48, 'Best seller', 'Iconic denim layer', 'A comfortable lived-in classic made for easy styling.', '/assets/category-collection.png', '0% center', 4.7, 143, false),
  ((select id from public.categories where slug='home-living'), 'Scented Candle Set', 'Calm Home Collection', 'scented-candle-set', 'Bazario Home', 'BZP1008', 36.99, 44.99, 90, 'Gift pick', 'Calm home fragrance collection', 'Soft balanced fragrances poured into minimal vessels.', '/assets/category-collection.png', '49% center', 4.9, 67, false)
on conflict (sku) do update set
  name = excluded.name, price = excluded.price, compare_price = excluded.compare_price,
  stock = excluded.stock, image_url = excluded.image_url, image_position = excluded.image_position;

insert into public.coupons (code, type, discount_value, min_spend, usage_limit, status) values
  ('WELCOME10', 'Percentage', 10, 50, 500, 'Active'),
  ('SAVE20', 'Percentage', 20, 100, 300, 'Active'),
  ('FLAT30', 'Fixed', 30, 150, 200, 'Active')
on conflict (code) do update set discount_value=excluded.discount_value, min_spend=excluded.min_spend, usage_limit=excluded.usage_limit;

insert into public.store_settings (store_name, store_email, store_phone, store_address, currency, timezone, description)
select 'Bazario', 'support@bazario.com', '+1 202 555 0142', '123 Commerce Street, San Francisco, CA 94107', 'USD', 'America/Los_Angeles', 'A modern e-commerce store offering premium products across electronics, fashion, beauty and home living.'
where not exists (select 1 from public.store_settings);

-- Create the user first in Authentication > Users, then replace the email below.
-- insert into public.admins (id, full_name, email, role)
-- select id, 'John Admin', email, 'super_admin' from auth.users where email = 'YOUR_ADMIN_EMAIL';
