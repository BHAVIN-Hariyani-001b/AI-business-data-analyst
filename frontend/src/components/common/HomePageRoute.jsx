import { lazy, Suspense } from "react";
import DataPilotLoader from "./DataPilotLoader.jsx";

const Home = lazy(() => import("../../pages/public/Home.jsx"));

function HomePageRoute() {
  return (
    <Suspense fallback={<DataPilotLoader />}>
      <Home />
    </Suspense>
  );
}

export default HomePageRoute;
