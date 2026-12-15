import { Outlet } from "react-router-dom";
import PageWapper from "../../layout/PageWapper";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-body">
      <header />
      <main className="">
        <PageWapper>
          <Outlet />
        </PageWapper>
      </main>
      <footer />
    </div>
  );
};

export default AdminLayout;
