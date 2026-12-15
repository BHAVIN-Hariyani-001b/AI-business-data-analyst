import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/instrument-sans/wght.css";
import { Outlet, useLocation } from "react-router-dom";
import HomeFooter from "./components/public/home/HomeFooter.jsx";
import HomeHeader from "./components/public/home/HomeHeader.jsx";

function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  if (!isHome) {
    return (
      <main className="min-h-screen bg-slate-50 font-body">
        <Outlet />
      </main>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 font-body text-slate-900">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_2%,rgba(79,70,229,0.10),transparent_34rem),radial-gradient(ellipse_at_94%_24%,rgba(16,185,129,0.06),transparent_28rem),radial-gradient(ellipse_at_52%_100%,rgba(245,158,11,0.045),transparent_34rem)]"
      />
      <header>
        <HomeHeader />
      </header>
      <main id="top" className="relative z-10">
        <Outlet />
      </main>
      <HomeFooter />
    </div>
  );
}

export default App;
