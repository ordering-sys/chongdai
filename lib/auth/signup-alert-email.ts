import type { User } from "@supabase/supabase-js";

const SANS = "Arial,Helvetica,sans-serif";
const KHMER = `'Kantumruy Pro','Khmer OS Battambang','Noto Sans Khmer',${SANS}`;

/** The address is typed by the person registering, so it must never reach the HTML as markup. */
const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/**
 * The new account email to the team, as HTML and plain text. It looks like the sign-in code email
 * (supabase/templates/otp-code.html): tables and inline styles, because mail apps ignore most other CSS.
 *
 * Nothing from Google goes in the email: the privacy policy (modules/legal/content.ts) says we use Google
 * data only to run the account and that no person reads it. Staff can look the account up by its ID.
 */
export function signupAlertEmail(user: User): { subject: string; html: string; text: string } {
  const providers: string[] = user.app_metadata.providers ?? [];
  const google = user.app_metadata.provider === "google" || providers.includes("google");
  const registered = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Phnom_Penh",
  }).format(new Date(user.created_at));

  const title = "New host registered";
  const intro = "Someone just created an account on Chongdai.";
  const hint = "See the account under Hosts in the admin console.";
  const rows: [label: string, value: string][] = [
    ...(google ? [] : [["Email", user.email ?? "unknown"] as [string, string]]),
    ["Sign-in method", google ? "Google" : "Email code"],
    ["Registered", `${registered} (Cambodia time)`],
    ["Account ID", user.id],
  ];

  const htmlRows = rows
    .map(([label, value], i) => {
      const line = i === 0 ? "" : "border-top:1px solid #DFE2CF;";
      const look = label === "Account ID" ? "font-family:'Courier New',monospace;font-size:13px;" : "font-size:15px;font-weight:700;";
      return `<tr><td style="padding:12px 16px;${line}font-family:${SANS};line-height:1.5;">
                <div style="font-size:12px;color:#5C5C5C;">${label}</div>
                <div style="${look}color:#2B2B2B;word-break:break-word;">${escapeHtml(value)}</div>
              </td></tr>`;
    })
    .join("\n              ");

  const html = `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title></head>
  <body style="margin:0;padding:0;background:#F7F5EA;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F5EA;padding:24px 12px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:460px;background:#FFFFFF;border-radius:12px;border:1px solid #DFE2CF;">
          <tr><td style="padding:28px 24px 20px;text-align:center;font-family:${SANS};color:#2B2B2B;">
            <div style="font-family:${KHMER};font-size:20px;line-height:1.7;font-weight:700;color:#1A3F22;"><span lang="km">ចងដៃ</span> <span style="font-family:${SANS};font-size:13px;letter-spacing:2px;color:#5C5C5C;">CHONGDAI</span></div>
            <h1 style="margin:18px 0 4px;font-size:20px;line-height:1.4;color:#2B2B2B;">${title}</h1>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#5C5C5C;">${intro}</p>
          </td></tr>
          <tr><td style="padding:0 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #DFE2CF;border-radius:12px;">
              ${htmlRows}
            </table>
          </td></tr>
          <tr><td style="padding:18px 24px 28px;text-align:center;font-family:${SANS};font-size:13px;line-height:1.6;color:#5C5C5C;">${hint}</td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;

  const text = [title, intro, "", ...rows.map(([label, value]) => `${label}: ${value}`), "", hint].join("\n");

  return { subject: "New Chongdai account", html, text };
}
