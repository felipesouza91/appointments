import Footer from "@/components/footer";
import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import SignUpFrom from "./components/signup-form";

export const metadata: Metadata = {
  title: "Sign up | Slotwise",
  description:
    "Create a Slotwise account to keep appointments, your schedule, and favorite providers together.",
};

export default function SignUpPage() {
  return (
    <div className="slotwise sw-auth-page">
      <header className="sw-header">
        <div className="sw-container sw-auth-header">
          <Link className="sw-brand" href="/" aria-label="Slotwise home">
            <span className="sw-brand-mark">
              <Check size={19} strokeWidth={2.6} />
            </span>
            <span>slotwise</span>
          </Link>
          <div className="sw-auth-header-actions">
            <Link
              className="sw-auth-browse-link sw-auth-signin-link"
              href="/signin"
              aria-label="Already a member? Sign in"
            >
              <span className="sw-auth-member-prefix">Already a member? </span>
              Sign in <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>
      <main className="sw-auth-main">
        <section className="sw-auth-story" aria-labelledby="signup-story-title">
          <span className="sw-auth-eyebrow">
            <span aria-hidden="true" /> Your time, your choice
          </span>
          <h1 id="signup-story-title">Better bookings start with you.</h1>
          <p>
            Create your account to organize appointments, see you schedule, and
            take controll of your time.
          </p>
        </section>
        <section className="sw-auth-card" aria-labelledby="signup-heading">
          <span className="sw-auth-kicker">GET STARTED</span>
          <h2 id="signup-heading">Create your account</h2>
          <p className="sw-auth-subtitle">
            A few details and you&apos;re ready to go.
          </p>
          <SignUpFrom />
          <p className="sw-auth-footer-copy">
            Already have an account? <Link href="/signin">Sign in</Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
