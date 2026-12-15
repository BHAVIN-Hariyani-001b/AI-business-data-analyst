import { Outlet } from "react-router-dom";
import Header from "../header/Header";
import PageWapper from "../../layout/PageWapper";

const UserLayout = () => {
  return (
    <>
      <header>
        <Header />
      </header>
      <main className="">
        <PageWapper>
          <Outlet />
        </PageWapper>
      </main>
      <footer />
    </>
  );
};

export default UserLayout;
