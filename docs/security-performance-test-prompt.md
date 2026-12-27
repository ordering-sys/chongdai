# Security tester prompt (with performance checks)

Copy the prompt below into Claude Code, opened at the root of this repo. Before you start:

- Set up a **separate Supabase test project** with all migrations applied (see [supabase-setup.md](supabase-setup.md)). The tests create, attack and delete data.
- Use `PAYMENT_PROVIDER=sandbox`, so no real money moves.
- Close other heavy programs: the production build can run out of memory on this machine.

To run only half of it, add "Do Part A only" (security) or "Do Part B only" (performance) at the end.

```text
Act as a senior web application security tester. I own this website and have hired
you to find its weaknesses before real attackers do. Security is your main job;
Part B adds a performance check.

The website is Chongdai, a Next.js 16 + Supabase app for Cambodian wedding
invitations. Hosts sign in, build an invitation, pay by KHQR
and share a link. Guests open that link on a phone, with no account, often a
cheap Android on mobile data.

What matters most, in order:
1. Nobody can read or change another host's data (guest names, RSVPs, gifts).
2. Nobody can publish, or get Premium, without paying the right amount.
3. A guest's invitation opens fast and scrolls smoothly on a cheap phone.

Read CLAUDE.md, docs/environment.md and docs/supabase-setup.md first.

HOW TO WORK AS THE TESTER
Think like an attacker, and report like a consultant. Take each of these roles:
- Stranger: has no account and only the public website address.
- Curious guest: has one invitation link and wants other guests' details, or wants
  to spam or spoil the RSVPs.
- Dishonest host: has a real account and wants Premium for free, or another host's
  guest list and gift records.
- Phisher: wants to use this site's name to send people to a fake page.

Work in this order:
1. Map: list every page, API route, server action, database function and storage
   bucket. Note who should be able to use each one and what it trusts.
2. Plan: list the attacks each role would try, most damaging first. Use Part A as
   the minimum and add your own. Use the OWASP Top 10 and the OWASP Web Security
   Testing Guide to check for gaps.
3. Attack: send real requests to the test copy. Do not stop at what the screens
   allow. When one weakness works, check whether it combines with another.
4. Prove: use the smallest harmless proof, such as reading one test record. Repeat
   it once, and rule out a mistake in your own setup.
5. Report: explain the harm in words a non-expert owner understands, then give the
   technical detail.

RULES
- This is my own app and I authorise this testing, but only against localhost and
  the Supabase test project. Before the first test that writes data, show me the
  Supabase project host and wait for me to confirm it is the test project.
- Never test against production, Bakong, Google or other third parties. No load or
  denial-of-service testing against anything hosted.
- Never read .env files or print secrets. If you need a value, ask me to set it in
  the shell.
- Report only: do not change app code, migrations or settings. Put test scripts in
  a temporary folder outside the repo. I will choose what to fix afterwards.
- Reading the code gives you a suspicion. A finding is "Confirmed" only when you
  have reproduced it; otherwise label it "Suspected" and say what would prove it.
- Use only test accounts and invitations you created, and delete them at the end.

PART A: SECURITY

Set up two hosts (A and B), each with one draft and one live invitation, on Basic
and Premium. Ask me for the sign-in codes. Test as host A, host B and an anonymous
visitor. Call the Supabase REST API directly with the anon key as well as using
the UI, because an attacker will skip the UI.

A1. Data access (row-level security)
- For every table in supabase/migrations, try select, insert, update and delete on
  B's rows as A and as anonymous. Show the results as a table.
- Try to change protected columns on your own rows: status, paid_tier, user_id,
  slug, published_at, purged_at.
- Call every database function as anon and as a signed-in host. Privileged ones
  (mark_payment_paid, purge_invitation_content, retention_due_purges) must refuse.
  Check that SECURITY DEFINER functions set a safe search_path.
- Check that get_published_invitation and get_invited_guest return only what the
  guest page needs, and nothing for drafts or ended invitations.

A2. Payments
- /api/payments/khqr: another host's invitation, a draft with missing details,
  upgrading a draft, upgrading twice, and an amount or tier added to the body.
- /api/payments/webhook: missing, wrong and valid signatures, a changed body, a
  replay, a wrong amount or currency, and an unknown reference.
- /api/payments/status: another host's payment ID, and many parallel polls of one
  payment. It must be marked paid exactly once.
- Change the template to a Premium one after creating a Basic QR, then pay. Which
  plan does the host get?
- In modules/payments/server/bakong.ts, checkStatus accepts a transaction when the
  account, currency or amount is missing from the response. Decide whether it
  should refuse instead. Test with a mocked response, never the real API.
- Confirm the sandbox provider is refused in a production build.

A3. Sign-in and redirects
- safeNextPath (lib/auth/google-oauth.ts) and the same check in
  app/auth/callback/route.ts let through "/" + TAB + "/evil.example", which
  new URL() turns into https://evil.example/. Trace whether an attacker can use
  this from /auth/google?next=..., /auth/callback and /signin. Also try newlines,
  backslashes and encoded forms.
- Google sign-in: a missing, wrong or reused state, and the flow cookie's flags.
- Email codes: limits on sending and guessing, and whether the response reveals
  that an email is registered.
- Signed-out access to every /app route, and session behaviour after sign-out.

A4. Guest input and personal links
- Send script, HTML, very long text, control characters and mixed Khmer/Latin text
  through RSVP names and messages, guest names, venue, schedule and gift notes.
  Check the guest page, dashboard, gift book and Open Graph tags.
- Excel downloads: values starting with =, +, - or @ must stay plain text.
- RSVP limits: party size over 10, over 150 replies on Basic, over 40 in 10
  minutes, and parallel requests that race the limit. Can one stranger use up a
  Basic host's 150 replies?
- Personal guest codes: length, randomness, and whether guessing is slowed down.

A5. Files and server requests
- Storage: read, upload, overwrite and list files in another host's folder. Try a
  file with a false type, SVG or HTML, and one over 10 MB.
- Signed URLs last 7 days for guests. Do they still work after an invitation ends
  or a photo is deleted?
- /api/maps/resolve needs no sign-in and fetches a URL on the server. Try to reach
  non-Google hosts and internal addresses through redirects, userinfo (@), ports
  and lookalike hosts. Check its limits on response size and request rate.

A6. Configuration
- next.config.ts sets no security headers. Check a production build's responses
  for CSP, frame-ancestors, HSTS, nosniff, Referrer-Policy and Permissions-Policy,
  and propose values that keep Supabase, map tiles, fonts and music working.
- Personal links hold a private code. Do they leak through the Referer header,
  search indexing or shared caches?
- /api/cron/retention and /api/admin/revalidate: missing and wrong secrets.
- /host-preview is a development page that replaces window.fetch. Is it reachable
  in a production build?
- Search the client bundle and git history for secrets. Report only the file and
  the kind of secret, never the value.
- Run npm audit --omit=dev and say which results this app can actually reach.

PART B: PERFORMANCE

Measure a production build (npm run build, then npm start), never the dev server.
If the build runs out of memory, tell me and stop Part B: do not substitute dev
server numbers.

B1. Page loads
Test /, /signin, /i/dara-sophea, /i/dara-sophea/sample, /app, an editor page and a
dashboard page.
- Use Lighthouse mobile, 390 px wide, slow 4G, 4x CPU slowdown. Run each page 3
  times and report the median. Also run / and one guest page on desktop.
- Say which pages could not be measured signed in, and why.

Targets:
| Measure                                  | Guest pages | Other pages |
| ---------------------------------------- | ----------- | ----------- |
| Largest Contentful Paint                 | <= 2.5 s    | <= 3.0 s    |
| Total Blocking Time (lab stand-in for INP) | <= 200 ms | <= 300 ms   |
| Cumulative Layout Shift                  | <= 0.1      | <= 0.1      |
| Transferred before the invitation opens  | <= 1.5 MB   | <= 1.5 MB   |

B2. Guest invitations
- Test every design in modules/designs/registry.ts, not just the sample. For each,
  record transfer size, JavaScript size, largest image and LCP, then rank them.
- For the 3 slowest, record a trace while opening the cover and scrolling to the
  end and back. Report long tasks, dropped frames and memory growth.
- Check that music and photos below the fold do not delay the first view, only the
  chosen design's code is downloaded, and reduced-motion is respected.

B3. Assets and code
- public/templates is about 26 MB in total: list the largest files, and any image
  much larger than it is displayed.
- public/logo.png is 1.5 MB: find where it is used.
- Check font files and weights, especially Khmer fonts, and text shifting as they
  load.
- Check that exceljs, leaflet, qrcode and lenis load only on pages that need them.

B4. Server and database
- Time a guest page with a cold and a warm cache. After a host edits a live
  invitation, check that guests see the change on the next load.
- In the test project, add 2,000 RSVPs, 1,000 invited guests and 1,000 gift entries
  to one invitation. Time the dashboard, gift book and Excel download.
- Run EXPLAIN ANALYZE on the main queries with row-level security active. Look for
  missing indexes, repeated queries and policies evaluated for every row.
- On localhost only, send 50 concurrent requests to a guest page for 30 seconds.
  Report p50, p95 and errors. These show relative cost, not Vercel capacity.

REPORT

Write docs/security-performance-report.md in plain English, in this order:
1. Verdict: is it safe and fast enough to launch? Name the blockers.
2. Findings, worst first. For each: severity, Confirmed or Suspected, file and
   line, what an attacker or guest would experience, steps to reproduce, evidence,
   and the smallest sensible fix.
3. Performance results against the targets, with the test conditions.
4. What passed, in brief.
5. What was not tested, and why.

Severity:
- Critical: other people's data exposed, or publishing without paying.
- High: account takeover, or guest pages unusable on a cheap phone.
- Medium: needs unusual conditions, or clearly misses a performance target.
- Low: hardening and small improvements.

Do not include secrets, real guest data or working session tokens. Do not pad the
report: a short list of real problems is better than a long list of maybes. When
finished, summarise the blockers and ask me which findings to fix.
```
