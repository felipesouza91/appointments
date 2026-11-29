import Footer from "@/components/footer";
import Header from "@/components/header";
import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import SignInForm from "./components/SignInForm";

export const metadata: Metadata = {
  title: "Sign in | Slotwise",
  description:
    "Sign in to Slotwise to manage your appointments and favorite providers.",
};

export default function SignInRoute() {
  return (
    <div className="slotwise sw-auth-page">
      <Header />

      <main className="sw-auth-main">
        <section className="sw-auth-story" aria-labelledby="auth-story-title">
          <span className="sw-auth-eyebrow">
            <span aria-hidden="true" /> Your time, your choice
          </span>
          <h1 id="auth-story-title">Make room for what matters.</h1>
          <p>
            Sign in to keep your bookings, schedule, and favorite providers
            together in one simple place.
          </p>
          <div className="sw-auth-story-card">
            <span className="sw-auth-story-icon">
              <CalendarDays size={19} />
            </span>
            <span>
              <strong>Your schedule, sorted.</strong>
              <small>
                Appointments are easier when everything is in one place.
              </small>
            </span>
          </div>
        </section>

        <section className="sw-auth-card" aria-labelledby="signin-heading">
          <span className="sw-auth-kicker">WELCOME BACK</span>
          <h2 id="signin-heading">Sign in to Slotwise</h2>
          <p className="sw-auth-subtitle">Pick up right where you left off.</p>

          <SignInForm />
          <div className="sw-auth-account-actions">
            <span>New to Slotwise?</span>
            <Link className="sw-auth-signup-button" href="/signup">
              Sign up
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
