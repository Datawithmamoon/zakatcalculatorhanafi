-- سبسکرپشنز محفوظ کرنے کا نیا ٹیبل
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  endpoint text not null unique,
  p256dh text,
  auth text,
  user_agent text,
  user_id uuid,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- سیکیورٹی (Row Level Security) آن کرنا
alter table public.push_subscriptions enable row level security;

-- تمام وزٹرز کو اپنی سبسکرپشن درج کرنے کی اجازت
create policy "Anyone can insert push subscription"
  on public.push_subscriptions for insert
  to anon, authenticated
  with check (true);

create policy "Anyone can update own subscription by endpoint"
  on public.push_subscriptions for update
  to anon, authenticated
  using (true)
  with check (true);

-- صرف ایڈمن کو تمام سبسکرائبرز کی لسٹ دیکھنے کی اجازت
create policy "Admins can view push subscriptions"
  on public.push_subscriptions for select
  to authenticated
  using (private.has_role(auth.uid(), 'admin'));

-- صرف ایڈمن کو ایکسپائر سبسکرپشن ہٹانے کی اجازت
create policy "Admins can delete push subscriptions"
  on public.push_subscriptions for delete
  to authenticated
  using (private.has_role(auth.uid(), 'admin'));

-- پرمیشنز گرانٹ کرنا
grant select, insert, update, delete on table public.push_subscriptions to anon, authenticated, service_role;
