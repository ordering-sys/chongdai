-- New plan prices: Basic $9 (36,000 riel), Premium $25 (100,000 riel).
-- The Basic -> Premium upgrade is the difference ($16 / 64,000 riel), computed in /api/payments/khqr.
-- Existing payment rows keep the amount they were created with.
update public.plans set price_usd_cents =   900, price_khr =  36000 where tier = 'basic';
update public.plans set price_usd_cents =  2500, price_khr = 100000 where tier = 'premium';
