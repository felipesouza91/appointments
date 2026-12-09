import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Footer from "../footer";
import BookingCard from "./components/booking-card";
import Header from "./components/header";

export function ServiceSchedulingLanding() {
  return (
    <div className="slotwise ">
      <div className="flex flex-1 flex-col min-h-dvh">
        <Header />
        <main id="home" className="flex flex-1">
          <section className="sw-container sw-hero">
            <div className="sw-hero-copy">
              <div className="sw-eyebrow">
                A better way to organize your store scheduled
              </div>
              <h1>
                Otimize your time.
                <br />
                <span>A full vision of you store.</span>
              </h1>
              <p>
                Organize your store scheduled. Less back-and-forth, more time
                for what matters.
              </p>
              <div className="sw-hero-buttons">
                <Link className="sw-button" href="/signup">
                  Sign up now <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <BookingCard />
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
