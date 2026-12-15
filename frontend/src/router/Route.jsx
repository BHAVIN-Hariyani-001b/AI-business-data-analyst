import { createBrowserRouter } from "react-router-dom";

import App from "../App.jsx";
import HomePageRoute from "../components/common/HomePageRoute.jsx";
import NotFound from "../pages/public/NotFound";
import Dashboard from "../components/user/Dashboard.jsx";
import Profile from "../pages/user/Profile";
import UserLayout from "../components/user/layout/UserLayout.jsx";
import AdminLayout from "../components/admin/layout/AdminLayout.jsx";
import AdminDashboard from "../components/admin/AdminDashboard.jsx";
import Users from "../pages/admin/Users.jsx";
import AuthPage from "../pages/auth/AuthPage.jsx";
import Guard from "./Guard.jsx";

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: "/", element: <HomePageRoute /> },
      {
        element: <Guard type="guest" />,
        children: [
          { path: "/login/*", element: <AuthPage mode="login" /> },
          { path: "/register/*", element: <AuthPage mode="register" /> },
        ],
      },
    ],
  },

  {
    id: "user",
    element: (
      <Guard type="user">
        <UserLayout />
      </Guard>
    ),
    children: [
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/profile", element: <Profile /> },
    ],
  },

  {
    id: "admin",
    path: "/admin",
    element: (
      <Guard type="admin">
        <AdminLayout />
      </Guard>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "users", element: <Users /> },
    ],
  },

  { path: "*", element: <NotFound /> },
]);
