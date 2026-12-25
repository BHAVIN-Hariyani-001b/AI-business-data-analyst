import { ClerkProvider } from "@clerk/react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { persistor, store } from "./store.js";
import { ThemeProvider } from "./ThemeProvider.jsx";
import { router } from "../router/Route.jsx";

const requiredEnvironment = [
  ["VITE_CLERK_PUBLISHABLE_KEY", import.meta.env.VITE_CLERK_PUBLISHABLE_KEY],
  ["VITE_BACKEND_BASE_URL", import.meta.env.VITE_BACKEND_BASE_URL],
];
const missingEnvironment = requiredEnvironment
  .filter(([, value]) => !value)
  .map(([name]) => name);

function MissingConfiguration({ names }) {
  return (
    <main className="mx-auto my-[15vh] max-w-2xl px-6 font-sans">
      <h1 className="text-2xl font-bold text-slate-900">Frontend configuration is incomplete</h1>
      <p className="mt-3 text-slate-600">Set these variables in the hosting provider’s frontend build settings, then rebuild and redeploy:</p>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">{names.map((name) => <li key={name}><code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono">{name}</code></li>)}</ul>
    </main>
  );
}

function Application() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          <ClerkProvider
            routerPush={(to) => router.navigate(to)}
            routerReplace={(to) => router.navigate(to, { replace: true })}
            signInFallbackRedirectUrl="/login"
            signUpFallbackRedirectUrl="/login"
            afterSignOutUrl="/"
            publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}
            signInUrl="/login"
            signUpUrl="/register"
            localization={{
              signIn: { start: { title: "Welcome back" } },
              signUp: { start: { title: "Create your account" } },
            }}
          >
            <Toaster position="top-right" toastOptions={{ duration: 5000 }} />
            <RouterProvider router={router} />
          </ClerkProvider>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}

export default function AppRoot() {
  return missingEnvironment.length
    ? <MissingConfiguration names={missingEnvironment} />
    : <Application />;
}
