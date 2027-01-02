"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, Stagger, StaggerItem } from "@/components/motion/Motion";
import { Button } from "@/components/ui/Button";
import { GoogleIcon } from "@/components/ui/Icons";
import { TopBar } from "@/components/ui/TopBar";
import { useSession } from "@/modules/auth/components/RequireSession";
import { reportEmailSignIn } from "@/lib/auth/actions";
import * as auth from "@/lib/auth/client";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { listInvitations } from "@/lib/store";
import { OTP_LENGTH, OtpInput } from "@/modules/auth/components/OtpInput";
import { signInContent } from "@/modules/auth/content";
import { inputClass } from "@/components/ui/field";



const RESEND_SECONDS = 60;

/**
 * One screen for both sign-in and registration: enter an email, get a
 * 6-digit code, type it in. The first sign-in creates the account.
 */
export function SignIn() {
  const c = useContent(signInContent);
  const { lang } = useLanguage();
  const router = useRouter();
  const { session } = useSession();
  // Opening /signin while already signed in skips the form. Not after signing in here: verify() picks the destination.
  const signingIn = useRef(false);
  useEffect(() => {
    if (session && !signingIn.current) router.replace(auth.nextFromLocation() ?? "/app");
  }, [session, router]);

  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [otp, setOtp] = useState("");
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  // Set when Google sign-in bounces back with /signin?error=… (see app/auth/google/callback).
  const [oauthError, setOauthError] = useState<"oauth_denied" | "oauth_failed" | null>(null);
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    // Read after hydration; useSearchParams would need a Suspense boundary.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (code === "oauth_denied" || code === "oauth_failed") setOauthError(code);
  }, []);
  const shownError = error || (oauthError ? c.errors[oauthError] : "");

  // Desktop: focus the email field on arrival. Not on phones, where it would throw the keyboard over the page.
  const emailRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) emailRef.current?.focus();
  }, []);

  const address = email.trim().toLowerCase();
  const emailOk = auth.isValidEmail(address);
  const showEmailError = touched && address.length > 0 && !emailOk;
  const otpOk = otp.length === OTP_LENGTH;
  const otpRef = useRef<HTMLInputElement>(null);
  const [codeRejected, setCodeRejected] = useState(false);

  useEffect(() => {
    if (step !== "otp" || seconds <= 0) return;
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [step, seconds]);

  const countdown = (() => {
    const s = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
    return lang === "km" ? toKhmerNumerals(s) : s;
  })();

  const errorText = (r: auth.AuthResult) => (r.ok ? "" : c.errors[r.error]);

  async function sendCode(resend = false) {
    setTouched(true);
    if (!emailOk || busy) return;
    setError("");
    setOauthError(null);
    setBusy(true);
    const r = await auth.sendEmailOtp(address);
    setBusy(false);
    if (!r.ok) return setError(errorText(r));
    setStep("otp");
    setOtp("");
    setCodeRejected(false);
    otpRef.current?.focus(); // after a resend; on the first send the field focuses itself
    setSeconds(RESEND_SECONDS);
    setNotice(resend ? c.resent : "");
  }

  /** The last digit sends the code by itself; the button stays for trying again after a lost connection. */
  function changeOtp(code: string) {
    if (busy || code === otp) return;
    setOtp(code);
    setCodeRejected(false);
    setError("");
    if (code.length === OTP_LENGTH) verify(code);
  }

  async function verify(code = otp) {
    if (code.length !== OTP_LENGTH || busy) return;
    setError("");
    signingIn.current = true;
    setBusy(true);
    const r = await auth.verifyEmailOtp(address, code);
    if (!r.ok || !r.session) {
      setBusy(false);
      signingIn.current = false;
      if (!r.ok && r.error === "invalid_code") {
        // Empty the boxes so the next code can be typed straight away.
        setOtp("");
        setCodeRejected(true);
        otpRef.current?.focus();
      }
      return setError(errorText(r));
    }
    // Tells the team about a new account. Not awaited: it must never hold up signing in.
    reportEmailSignIn().catch((e) => console.error("reportEmailSignIn failed:", e));
    // ?next= (e.g. a template picked on the landing page) wins; otherwise new hosts go to the picker.
    const next = auth.nextFromLocation();
    if (next) return router.push(next);
    const existing = await listInvitations(r.session.userId).catch(() => []);
    router.push(existing.length > 0 ? "/app" : "/app/new");
  }

  async function google() {
    signingIn.current = true;
    setOauthError(null);
    setBusy(true);
    setGoogleBusy(true);
    const r = await auth.signInWithGoogle(auth.nextFromLocation() ?? "/app"); // leaves the page on success
    if (!r.ok) {
      setBusy(false);
      setGoogleBusy(false);
      signingIn.current = false;
      setError(errorText(r));
    }
  }

  return (
    // The same glass as the editor and the pay page: a bar on top and the form in one panel.
    <div className="glass-shell glass-vivid flex min-h-dvh flex-col">
    <header className="glass-bar sticky top-0 z-20 border-b border-line px-3 py-2 lg:top-3 lg:mx-auto lg:mt-3 lg:w-[calc(100%-3rem)] lg:max-w-[1232px] lg:rounded-3xl lg:border-0 lg:px-5">
      <TopBar backHref="/" />
    </header>
    <main className="flex grow flex-col items-center justify-start px-4 py-6 sm:justify-center">
    <div className="w-full max-w-[440px] rounded-[28px] bg-white px-5 pt-7 pb-6 shadow-card sm:px-8 sm:pt-9">

      <Stagger onMount stagger={0.08} className="flex flex-col items-center text-center">
        <StaggerItem variant="popIn" className="size-16 overflow-hidden rounded-[18px]">
          <Image src="/brand/app-icon.svg" alt="" width={64} height={64} unoptimized className="size-16" />
        </StaggerItem>
        <StaggerItem as="h1" className="mt-4 mb-1 text-[22px] leading-[1.6] font-bold text-balance sm:text-2xl sm:leading-[1.6]">{c.title}</StaggerItem>
        <StaggerItem as="p" className="text-sm leading-[1.7] text-muted">
          {step === "otp" ? (
            <>
              {c.subOtp} <span lang="en" className="font-semibold break-all text-charcoal">{address}</span>
            </>
          ) : (
            c.subEmail
          )}
        </StaggerItem>
      </Stagger>

      <div className="flex flex-col gap-3.5 pt-6">
        {/* The next step comes in at once (no waiting for the old one to leave), so the code field and keyboard are quick. */}
        <AnimatePresence initial={false}>
        {step === "email" ? (
          <motion.form
            key="email"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="flex flex-col gap-3.5"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              sendCode();
            }}
          >
            <label htmlFor="email" className="text-sm font-semibold">{c.email}</label>
            <input
              ref={emailRef}
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={c.emailPh}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched(true)}
                aria-invalid={showEmailError}
              aria-describedby={showEmailError ? "email-error" : undefined}
              className={cn(inputClass, "glass-field min-h-[52px] px-3.5 text-[17px]")}
            />
            {showEmailError && <p id="email-error" className="text-[13px] text-alert">{c.emailError}</p>}
            <Button type="submit" fullWidth disabled={busy} className="min-h-[52px]">{busy && !googleBusy ? c.wait : c.send}</Button>
          </motion.form>
        ) : (
          <motion.form
            key="otp"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="flex flex-col gap-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              verify();
            }}
          >
            <label htmlFor="otp" className="text-sm font-semibold">{c.code}</label>
            <OtpInput
              ref={otpRef}
              id="otp"
              autoFocus
              value={otp}
              onChange={changeOtp}
              readOnly={busy}
              invalid={codeRejected}
              aria-describedby="otp-hint"
            />
            <p id="otp-hint" className="text-center text-[13px] text-muted">{c.codeHint}</p>
            <Button type="submit" fullWidth disabled={!otpOk || busy} className="min-h-[52px]">{busy && !googleBusy ? c.wait : c.cont}</Button>
            <div className="flex flex-wrap items-center justify-center gap-x-4 text-[13px]">
              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setOtp("");
                  setCodeRejected(false);
                  setError("");
                }}
                className="min-h-11 cursor-pointer text-maroon"
              >
                {c.change}
              </button>
              {seconds > 0 ? (
                <span className="text-muted" aria-live="off">{c.resendIn} {countdown}</span>
              ) : (
                <button type="button" onClick={() => sendCode(true)} disabled={busy} className="min-h-11 cursor-pointer text-maroon">
                  {c.resend}
                </button>
              )}
            </div>
            <p role="status" className="text-center text-[13px] text-jade-ink">{notice}</p>
          </motion.form>
        )}
        </AnimatePresence>

        <AnimatePresence>
          {shownError && (
            <motion.p
              key="error"
              role="alert"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden rounded-card bg-alert-soft px-3 py-2 text-[13px] text-alert"
            >
              {shownError}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Google only on the email step: on the code step the host has already chosen email. */}
        {step === "email" && (
        <>
        <div className="my-1.5 flex items-center gap-3 text-[13px] text-muted">
          <div className="h-px grow bg-line-strong" />
          <span>{c.or}</span>
          <div className="h-px grow bg-line-strong" />
        </div>

        <Button
          variant="secondary"
          fullWidth
          onClick={google}
          disabled={busy}
          className="min-h-[52px] gap-2.5 border-line-strong text-charcoal hover:bg-sand-light"
        >
          <GoogleIcon />
          {googleBusy ? c.wait : c.google}
        </Button>
        </>
        )}
      </div>

      <p className="mt-6 text-center text-xs leading-[1.7] text-muted">
        {c.terms.before}
        <Link href="/terms" className="underline hover:text-maroon">{c.terms.terms}</Link>
        {c.terms.and}
        <Link href="/privacy" className="underline hover:text-maroon">{c.terms.privacy}</Link>
        {c.terms.after}
      </p>
    </div>
    </main>
    </div>
  );
}
