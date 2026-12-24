-- Basic costs $10 (40,000 riel). Staff already set this on the live database in the
-- admin console; this keeps a new database built from the migrations the same.
-- Changes only the old $9 price, so a price set later in the admin console is kept.
-- The Basic -> Premium upgrade is the difference, now $15 / 60,000 riel.
update public.plans
set price_usd_cents = 1000, price_khr = 40000
where tier = 'basic' and price_usd_cents = 900 and price_khr = 36000;
