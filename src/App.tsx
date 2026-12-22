import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { useLenis } from "@/shared/utils/useLenis";

const Home = lazy(() => import("./modules/home/pages"));
const NotFound = lazy(() => import("./modules/not-found/pages"));

function App() {
  useLenis();

  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;
