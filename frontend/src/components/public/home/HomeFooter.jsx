import { Link } from "react-router-dom";
import { Brand } from "./HomePrimitives.jsx";

function HomeFooter() {
  return (
    <footer className="relative z-10 mx-auto flex max-w-7xl flex-col gap-5 border-t border-slate-200 px-4 py-7 sm:px-8 md:flex-row md:items-center md:justify-between">
      <Brand />
      <nav
        className="flex flex-wrap gap-x-1 gap-y-1 text-xs text-slate-600"
        aria-label="Footer navigation"
      >
        <a className="rounded-full px-3 py-2 transition hover:-translate-y-px hover:bg-indigo-500/10 hover:text-indigo-600" href="#about">About</a>
        <a className="rounded-full px-3 py-2 transition hover:-translate-y-px hover:bg-indigo-500/10 hover:text-indigo-600" href="#contact">Contact</a>
        <Link className="rounded-full px-3 py-2 transition hover:-translate-y-px hover:bg-indigo-500/10 hover:text-indigo-600" to="/login">Log in</Link>
        <Link className="rounded-full px-3 py-2 transition hover:-translate-y-px hover:bg-indigo-500/10 hover:text-indigo-600" to="/register">Register</Link>
      </nav>
      <div className="flex items-center text-[11px] text-slate-500">
        <span>© 2026 DataPilot BI</span>
      </div>
    </footer>
  );
}

export default HomeFooter;
