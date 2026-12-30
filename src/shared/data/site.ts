export type NavItem = { label: string; href: string };

// Com a barra na frente, os links também funcionam a partir das outras páginas.
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#top" },
  { label: "The Brand", href: "/#brand" },
  { label: "Collection", href: "/#collection" },
  { label: "Creation", href: "/#creation" },
  { label: "Gallery", href: "/#gallery" },
];

export const MENU_LINK: NavItem = { label: "Menu", href: "/menu" };

export const LEGAL_LINKS: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
