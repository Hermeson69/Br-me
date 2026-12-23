export const HOME = { label: "Início", load: () => import("@/modules/home/pages") };
export const NOT_FOUND = { label: "404", load: () => import("@/modules/not-found/pages") };

export const getRoute = (pathname: string) => (pathname === "/" ? HOME : NOT_FOUND);
