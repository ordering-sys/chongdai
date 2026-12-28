import type { Metadata } from "next";
import { SignIn } from "@/modules/auth/components/SignIn";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: true } };

export default function SignInPage() {
  return <SignIn />;
}
