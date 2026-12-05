# Bakong KHQR payments: how it works and how to set it up

This guide explains how Chongdai takes payment with Bakong KHQR, how to switch it on for a new environment, and what to change when you extend it. Env var details are in [environment.md](environment.md); database setup is in [supabase-setup.md](supabase-setup.md).

## 1. How a payment flows

```
Host taps Pay (PayScreen)
  → lib/store.ts startPayment()
  → POST /api/payments/khqr            computes the price from the `plans` table (never from the client)
      → getPaymentAdapter()            "bakong" by default
      → bakongAdapter.createCharge()   builds the KHQR string locally (khqr.ts)
      → providerRef = md5(KHQR string)
      → insert row in `payments` (status pending, expires in 10 min)
  ← QR payload shown in the pay sheet

Pay sheet polls GET /api/payments/status?id=<paymentId>
  → bakongAdapter.checkStatus(md5)     POST {BAKONG_API_URL}/v1/check_transaction_by_md5
  → "paid" only if account, currency and amount match
  → publish() → mark_payment_paid()    payment paid + invitation live, one transaction, idempotent
  → revalidateTag(invitation:<slug>, { expire: 0 })
```

Key points:

- **Bakong has no merchant webhook.** Polling (`/api/payments/status`) is the main confirmation path. `/api/payments/webhook` exists only for your own relay, signed with `PAYMENT_WEBHOOK_SECRET`.
- **The QR is built by us**, not by an SDK: [khqr.ts](../modules/payments/server/khqr.ts) writes the EMVCo/KHQR fields and the CRC-16 checksum. Bakong identifies a QR by the md5 of its full string.
- **Only the database function `mark_payment_paid()`** can turn an invitation live. It is granted to `service_role` only.
- Amounts are integers: USD cents or whole riel. Never mix them.

## 2. Files

| File | Role |
| --- | --- |
| [modules/payments/server/bakong.ts](../modules/payments/server/bakong.ts) | Bakong adapter: config, `createCharge`, `parseWebhook`, `checkStatus` |
| [modules/payments/server/khqr.ts](../modules/payments/server/khqr.ts) | Builds the KHQR string and its md5 |
| [modules/payments/server/index.ts](../modules/payments/server/index.ts) | Adapter registry, `getPaymentAdapter()`, 10-minute TTL, payment reference |
| [modules/payments/server/types.ts](../modules/payments/server/types.ts) | `PaymentAdapter` interface and errors |
| [modules/payments/server/parse.ts](../modules/payments/server/parse.ts) | Currency and amount helpers |
| [modules/payments/server/signature.ts](../modules/payments/server/signature.ts) | HMAC check for the webhook |
| [modules/payments/server/sandbox.ts](../modules/payments/server/sandbox.ts) | Fake provider for local work (paid after 3 s) |
| [app/api/payments/khqr/route.ts](../app/api/payments/khqr/route.ts) | Create a charge (publish or `upgrade: true`) |
| [app/api/payments/status/route.ts](../app/api/payments/status/route.ts) | Poll, confirm with Bakong, publish |
| [app/api/payments/webhook/route.ts](../app/api/payments/webhook/route.ts) | Signed callback from a relay |
| [modules/payments/components/PayScreen.tsx](../modules/payments/components/PayScreen.tsx) | Pay sheet UI, countdown, polling |
| [scripts/check-bakong.mjs](../scripts/check-bakong.mjs) | `npm run bakong:check` |
| `supabase/migrations/20261122090000_init.sql` | `payments` table, `payment_provider` enum, `mark_payment_paid()` |

`modules/payments/server/*` is server-only. Never import it from a client component.

## 3. Setting up Bakong for an environment

1. **Get an account and token.** Register at the NBC Bakong developer portal (https://api-bakong.nbc.gov.kh) with the email of the Bakong account that will receive money. Copy the API token. It expires, so note the renewal date.
2. **Decide the account type.**
   - Individual account: set only `BAKONG_ACCOUNT_ID` (e.g. `name@aclb`). The QR uses tag 29.
   - Merchant account: also set `BAKONG_MERCHANT_ID` and `BAKONG_ACQUIRING_BANK`. The QR uses tag 30.
3. **Set env vars** (`.env` locally, Vercel project settings in production):

   ```bash
   PAYMENT_PROVIDER=bakong
   BAKONG_ACCOUNT_ID=yourname@bank
   BAKONG_API_TOKEN=...            # secret, server only
   BAKONG_API_URL=https://api-bakong.nbc.gov.kh
   BAKONG_MERCHANT_NAME=Chongdai   # ASCII, max 25 chars
   BAKONG_MERCHANT_CITY=Phnom Penh # ASCII, max 15 chars
   BAKONG_MERCHANT_ID=             # merchant accounts only
   BAKONG_ACQUIRING_BANK=          # merchant accounts only
   ```

4. **Check the setup:**

   ```bash
   npm run bakong:check                 # settings, token and network
   npm run bakong:check -- --qr 0.01    # writes a real $0.01 QR, scan and pay it, waits for confirmation
   npm run bakong:check -- --md5 <md5>  # look up one payment
   ```

   The script never prints secrets.
5. **Apply the migrations** in order so the `payments` table and `mark_payment_paid()` exist.
6. **Test end to end:** create a draft, open Pay, scan with any KHQR app (ABA, ACLEDA, Wing, Bakong), pay, and confirm the invitation turns live and `/i/<slug>` shows it.

### Local development without money

Set `PAYMENT_PROVIDER=sandbox`. The QR is a fake string, and the status poll reports "paid" after 3 seconds through the same `mark_payment_paid()` path. Production always refuses the sandbox (`getPaymentAdapter` throws).

## 4. Common problems

| Symptom | Cause | Fix |
| --- | --- | --- |
| Pay sheet stays "waiting", log shows `check refused: HTTP 401` | Token expired | Renew in the Bakong portal, update `BAKONG_API_TOKEN`, redeploy |
| Same with `HTTP 403` | The Bakong API is geo-restricted to Cambodia | Run the status check from a server in Cambodia, or through a relay there that posts to `/api/payments/webhook` |
| `transaction does not match the charge` | Wrong account, currency or amount paid | The payment is reported `failed`; check `BAKONG_ACCOUNT_ID` matches the QR |
| `/api/payments/khqr` returns 503 `provider_unavailable` | Missing `BAKONG_*` vars, or sandbox in production | Set the vars; use `PAYMENT_PROVIDER=bakong` |
| Banking app refuses the QR | Expired (10 min) or non-ASCII merchant name/city | Create a new charge; keep name and city plain Latin |
| Paid but guests still see the old page | Cache tag not refreshed | Make sure `revalidateTag(invitationTag(slug), { expire: 0 })` runs after `publish()` |

## 5. Using a relay (when the server is outside Cambodia)

Run a small worker in Cambodia that checks pending md5s against Bakong and posts to our webhook:

```http
POST /api/payments/webhook
x-signature: <hex HMAC-SHA256 of the raw body with PAYMENT_WEBHOOK_SECRET>
content-type: application/json

{"provider_ref": "<md5>", "status": "paid", "amount": "9.00", "currency": "USD"}
```

`amount` is in major units for Bakong (`"9.00"` USD, `"36000"` KHR). Set `PAYMENT_CONFIRM_WEBHOOKS=true` if you want the server to double-check with Bakong too (only useful when the server itself can reach the API). Replays are safe: `mark_payment_paid()` is idempotent on `provider_ref`.

## 6. Rules when changing payment code

1. **Price comes from the `plans` table on the server.** Never accept an amount from the client. Upgrades charge Premium minus Basic.
2. **Every path to "live" goes through `publish()` → `mark_payment_paid()`.** Don't update `invitations.status` anywhere else.
3. **Refresh the guest cache** with `revalidateTag(invitationTag(slug), { expire: 0 })` after a payment publishes.
4. **Keep amounts in minor units** (cents / riel) in code and the database. Convert only at the edge (`toMajorString`, `toMinorUnits`).
5. **Verify before trusting.** `checkStatus` must check account, currency and amount. Webhooks must pass `verifyHmac`.
6. **Secrets stay server-side.** No `NEXT_PUBLIC_` prefix on `BAKONG_API_TOKEN` or `PAYMENT_WEBHOOK_SECRET`; never log them.
7. **Show both USD and riel** in any payment UI. Keep its `km` and `en` copy together, as the rest of the pay screen does.
8. **Schema changes go in a new migration**, and update `lib/supabase/database.types.ts` with it.
9. Run `npm run lint` and `npm run build` (or `npx next typegen && npx tsc --noEmit -p .`) before calling it done.

## 7. Adding another provider (e.g. ABA PayWay)

The enum `payment_provider` already includes `aba_payway`.

1. Create `modules/payments/server/<provider>.ts` exporting a `PaymentAdapter` (`id`, `createCharge`, `parseWebhook`, optional `checkStatus`). Throw `ProviderNotConfiguredError` when env vars are missing.
2. Add the id to `ProviderId` in `types.ts` and to the `adapters` map in `index.ts`.
3. Add its env vars to `docs/environment.md`.
4. If the provider has real webhooks, register `{NEXT_PUBLIC_SITE_URL}/api/payments/webhook` with it and set the signature header/secret.
5. Update CLAUDE.md ("Payments") and the privacy policy if the provider receives new personal data.
