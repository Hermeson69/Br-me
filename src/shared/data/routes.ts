export const HOME = { label: "Início", load: () => import("@/modules/home/pages") };
export const MENU = { label: "Menu", load: () => import("@/modules/menu/pages") };
export const NOT_FOUND = { label: "404", load: () => import("@/modules/not-found/pages") };

const ROUTES: Record<string, typeof HOME> = { "/": HOME, "/menu": MENU };

export const getRoute = (pathname: string) => ROUTES[pathname] ?? NOT_FOUND;
