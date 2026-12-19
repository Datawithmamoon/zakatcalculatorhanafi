-- پش رکنیتوں کی اجازتیں سخت کریں:
-- عام وزٹر صرف اپنی رکنیت درج کر سکے؛ کسی اور کی رکنیت بدلنا، دیکھنا یا حذف کرنا ممکن نہ ہو۔
drop policy if exists "Anyone can update own subscription by endpoint" on public.push_subscriptions;

revoke select, update, delete on table public.push_subscriptions from anon;
revoke update on table public.push_subscriptions from authenticated;
grant insert on table public.push_subscriptions to anon, authenticated;
