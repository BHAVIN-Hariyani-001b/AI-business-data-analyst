import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@clerk/react";
import toast from "react-hot-toast";
import { UserProfileAPI } from "../middleware/auth/auth.js";
import DataPilotLoader from "../components/common/DataPilotLoader.jsx";

export default function Guard({ type, children }) {
  const { isLoaded, isSignedIn, userId } = useAuth();
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!isSignedIn) return;
    let active = true;

    (async () => {
      try {
        const user = await UserProfileAPI();
        if (active) setResult({ userId, user });
      } catch {
        if (active) {
          toast.error("Could not load your account.", {
            id: "account-load-error",
          });
          setResult({ userId, error: true });
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [isSignedIn, userId]);

  if (!isLoaded) return <DataPilotLoader message="Checking your secure session" />;

  if (!isSignedIn) {
    if (type === "guest") return children ?? <Outlet />;
    return <Navigate to="/login" replace />;
  }

  if (result?.userId !== userId) {
    return <DataPilotLoader message="Loading your account" />;
  }
  if (result.error) return <Navigate to="/" replace />;

  const { user } = result;
  if (type === "guest")
    return (
      <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />
    );
  if (type === "admin" && user.role !== "admin")
    return <Navigate to="/dashboard" replace />;

  return children ?? <Outlet context={user} />;
}
