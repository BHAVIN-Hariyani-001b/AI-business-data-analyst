import {
  CodeIcon,
  EraserLineIcon,
  File02Icon,
  GraphBarLineIcon,
  GridDashboard02Icon,
  SparkleAi01Icon,
  UploadUpIcon,
  UserCircleIcon,
} from "@pikaicons/core-free";

export const getDashboardNavigation = (isAdmin) => {
  const basePath = isAdmin ? "/admin" : "";
  const overviewPath = isAdmin ? "/admin" : "/dashboard";

  return [
    {
      label: "Workspace",
      items: [
        { label: "Overview", to: overviewPath, icon: GridDashboard02Icon },
        ...(isAdmin
          ? [{ label: "Users", to: "/admin/users", icon: UserCircleIcon }]
          : []),
      ],
    },
    {
      label: "Data tools",
      items: [
        { label: "Upload data", to: `${basePath}/upload`, icon: UploadUpIcon },
        { label: "All files", to: `${basePath}/files`, icon: File02Icon },
        { label: "Clean & explore", to: `${basePath}/cleaning`, icon: EraserLineIcon },
        { label: "AI analyst", to: `${basePath}/ai-analyst`, icon: SparkleAi01Icon },
        { label: "Natural language SQL", to: `${basePath}/sql`, icon: CodeIcon },
        { label: "Reports", to: `${basePath}/reports`, icon: GraphBarLineIcon },
      ],
    },
    {
      label: "Account",
      items: [
        {
          label: "Profile",
          to: isAdmin ? "/admin/profile" : "/profile",
          icon: UserCircleIcon,
        },
      ],
    },
  ];
};

export const getPageTitle = (pathname) => {
  if (pathname.endsWith("/users")) return "Users";
  if (pathname.endsWith("/upload")) return "Upload data";
  if (pathname.endsWith("/files")) return "All files";
  if (pathname.endsWith("/cleaning")) return "Clean & explore";
  if (pathname.endsWith("/ai-analyst")) return "AI analyst";
  if (pathname.endsWith("/sql")) return "Natural language SQL";
  if (pathname.endsWith("/reports")) return "Reports";
  if (pathname.endsWith("/profile")) return "Profile";
  return pathname.startsWith("/admin") ? "Admin overview" : "Overview";
};
