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
    <div className="slotwise flex flex-col flex-1">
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
    </div>
  );
}
