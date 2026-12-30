import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import LoadingScreen from "@/shared/components/loadingScreen";
import RouteTransition from "@/shared/components/routeTransition";
import { HOME, MENU, NOT_FOUND, PRIVACY, TERMS } from "@/shared/data/routes";
import ThemeProvider from "@/shared/providers/themeProvider";
import { useLenis } from "@/shared/utils/useLenis";

const Home = lazy(HOME.load);
const Menu = lazy(MENU.load);
const Privacy = lazy(PRIVACY.load);
const Terms = lazy(TERMS.load);
const NotFound = lazy(NOT_FOUND.load);

function App() {
  useLenis();

  return (
    <ThemeProvider>
      <LoadingScreen />
      <RouteTransition />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ThemeProvider>
  );
}

export default App;
