export const HOME = { label: "Home", load: () => import("@/modules/home/pages") };
export const MENU = { label: "Menu", load: () => import("@/modules/menu/pages") };
export const PRIVACY = { label: "Privacy", load: () => import("@/modules/legal/pages/privacy") };
export const TERMS = { label: "Terms", load: () => import("@/modules/legal/pages/terms") };
export const NOT_FOUND = { label: "404", load: () => import("@/modules/not-found/pages") };

const ROUTES: Record<string, typeof HOME> = {
  "/": HOME,
  "/menu": MENU,
  "/privacy": PRIVACY,
  "/terms": TERMS,
};

export const getRoute = (pathname: string) => ROUTES[pathname] ?? NOT_FOUND;
