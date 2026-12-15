import { Link } from "react-router-dom";
import { Reveal } from "./HomeMotion.jsx";

function ContactSection() {
  return (
    <Reveal className="mx-auto mb-16 max-w-7xl px-4 sm:px-8">
      <section
        id="contact"
        className="relative flex flex-col gap-8 overflow-hidden rounded-3xl border border-white/15 bg-[radial-gradient(circle_at_85%_0%,rgba(79,70,229,0.4),transparent_44%),linear-gradient(135deg,#0f172a,#1e1b4b_78%)] px-6 py-12 shadow-[0_20px_48px_rgba(15,23,42,0.14)] transition hover:-translate-y-1 sm:px-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="relative z-10 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[.15em] text-cyan-100">
            Contact DataPilot BI
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-.03em] text-white sm:text-4xl">
            Have a question or a big idea?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-indigo-100/80">
            We’d love to hear what you’re working on. Create an account to
            explore DataPilot BI, or sign in to continue where you left off.
          </p>
        </div>
        <div className="relative z-10 flex shrink-0 flex-col items-start gap-3 lg:items-center">
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-indigo-50"
          >
            Get started <span aria-hidden="true">→</span>
          </Link>
          <Link className="rounded-full px-3 py-2 text-xs text-indigo-100/80 transition hover:bg-white/10 hover:text-white" to="/login">
            Already with us? Log in
          </Link>
        </div>
      </section>
    </Reveal>
  );
}

export default ContactSection;
