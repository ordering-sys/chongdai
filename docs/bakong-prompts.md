# Prompt guide: asking an AI assistant to work on Bakong payments

Copy-ready prompts for Claude Code (or another coding assistant) when you work on payments in this project. Read [bakong-guide.md](bakong-guide.md) first; the prompts point the assistant at it.

## How to write a good payment prompt

1. **Point at the guide and the files.** Start with "Read docs/bakong-guide.md and modules/payments/server/" so the assistant uses the existing adapter instead of inventing a new flow.
2. **Say the goal and the limit.** What should change, and what must not (e.g. "don't touch mark_payment_paid").
3. **Name the environment.** Local sandbox, staging or production; whether the server is in Cambodia.
4. **Paste the real error**, from the server log or `npm run bakong:check`, with secrets removed.
5. **Ask for a check at the end:** lint, build, and how to test it.
6. **Never paste secrets** (`BAKONG_API_TOKEN`, `PAYMENT_WEBHOOK_SECRET`, service role key) into a prompt.

Template:

```text
Read docs/bakong-guide.md and CLAUDE.md, then the files in modules/payments/server/.
Goal: <what you want>.
Constraints: keep prices from the plans table, publish only through mark_payment_paid(),
refresh invitation:<slug> after publishing, amounts stay in cents/riel, no secrets in logs.
Environment: <local sandbox | staging | production>, server <in | outside> Cambodia.
Context / error: <paste log without secrets>.
When done: run npm run lint and the type check, and tell me how to test it.
```

## Ready-made prompts

### Set up Bakong on a new environment

```text
Read docs/bakong-guide.md section 3. I'm setting up Bakong on <staging/production>
with an <individual/merchant> account. List the exact env vars I need to set,
which ones are secret, and the commands to verify the setup. Don't change any code.
```

### Payment stays "waiting"

```text
The pay sheet never confirms a Bakong payment. Server log:
<paste log, no secrets>
Read docs/bakong-guide.md section 4 and modules/payments/server/bakong.ts.
Tell me the likely cause and the fix. Only change code if the bug is in our code.
```

### Check the KHQR string is valid

```text
Review modules/payments/server/khqr.ts against the NBC KHQR spec: tag order,
lengths, tag 29 vs 30, currency codes 840/116, amount format, tag 99 timestamps
and CRC-16/CCITT-FALSE. Report anything wrong with a concrete example string.
Don't rewrite the file unless you find a real bug.
```

### Build a relay for servers outside Cambodia

```text
Read docs/bakong-guide.md section 5. Design a small relay that runs in Cambodia,
polls Bakong check_transaction_by_md5 for our pending payments, and posts signed
events to /api/payments/webhook. Explain how it gets the pending md5 list safely
(no service role key outside our servers if avoidable). Plan first, no code yet.
```

### Add a new currency or price change

```text
I want to change the Premium price to <amount USD / riel>. Read CLAUDE.md "Product rules"
and docs/bakong-guide.md section 6. Add a new Supabase migration for the plans table,
update lib/supabase/database.types.ts if needed, PLANS in lib/mock-data.ts, the landing
pricing cards, and the upgrade difference. Show both USD and riel everywhere.
```

### Add ABA PayWay as a second provider

```text
Read docs/bakong-guide.md section 7 and modules/payments/server/. Add an ABA PayWay
adapter that implements PaymentAdapter, registered in index.ts, without changing the
Bakong flow. Use their webhook with HMAC verification. Update docs/environment.md and
CLAUDE.md. Ask me for the PayWay API details you need instead of guessing them.
```

### Security review of the payment code

```text
Review app/api/payments/* and modules/payments/server/* for security issues:
amount taken from the client, missing auth or ownership checks, webhook signature
bypass, sandbox reachable in production, secrets in logs, replay of a paid event,
paying a cheaper amount or the wrong currency. Report findings with file and line;
don't fix yet.
```

### Pay screen UI change

```text
Change <what> in modules/payments/components/PayScreen.tsx. Follow CLAUDE.md
"Language and design": Khmer first with English, both USD and riel, one maroon
button per area, BottomSheet for dialogs, Khmer line height >= 1.6. Keep its km/en copy
inside PayScreen.tsx as it is now. Then ask the khmer-ui-reviewer agent to review it.
```

## Prompts to avoid

| Avoid | Why | Better |
| --- | --- | --- |
| "Add Bakong payments" | It already exists; the assistant may build a second flow | "Read docs/bakong-guide.md, then <specific change>" |
| "Use the bakong-khqr npm SDK" | We build the QR ourselves in khqr.ts | Ask to fix or extend `khqr.ts` |
| "Just set the invitation live when the QR is shown" | Skips payment confirmation | Keep `mark_payment_paid()` as the only path |
| "Here's my token: ..." | Leaks a secret | Describe the error, never the value |
| "Make it work in production with sandbox" | Sandbox is refused in production on purpose | Fix the Bakong config instead |
