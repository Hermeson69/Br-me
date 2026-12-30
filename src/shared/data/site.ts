export type NavItem = { label: string; href: string };

// Com a barra na frente, os links também funcionam a partir da página 404.
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#top" },
  { label: "The Brand", href: "/#marca" },
  { label: "Collection", href: "/#colecao" },
  { label: "Creation", href: "/#criacao" },
  { label: "Gallery", href: "/#galeria" },
];

export const WAITLIST: NavItem = { label: "Join the list", href: "/#lista" };

// Provisório: trocar pelos contatos reais da Brûme.
export const EMAIL = "contato@example.com";

export const EXTERNAL_LINKS: NavItem[] = [
  { label: "Instagram", href: "https://example.com/instagram" },
  { label: "Privacidade", href: "https://example.com/privacidade" },
];
