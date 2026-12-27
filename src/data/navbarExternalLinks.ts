type NavbarExternalLinks = {
  products: Array<{
    label: string;
    sub: string;
    href: string;
    external: boolean;
  }>;
};

// Channel/profile links (LinkedIn, GitHub, ...) live in src/data/channels.ts, the single source of truth.
export const NAVBAR_EXTERNAL_LINKS: NavbarExternalLinks = {
  products: [
    { label: 'xHumanOS', sub: 'Career intelligence for individuals', href: 'https://exponentialos.io/xhumanOS/', external: true },
    { label: 'xTeamOS', sub: 'Team performance & culture', href: 'https://exponentialos.io/xteamos/', external: true },
    { label: 'Co-Dialectic', sub: 'AI coaching protocol', href: 'https://github.com/thewhyman/prompt-engineering-in-action', external: true },
    { label: 'xos.name', sub: 'Namespace & brand hub', href: 'https://xos.name', external: true },
    { label: 'Open Source', sub: 'Free tools, including Co-Dialectic', href: '/resources#open-source', external: false },
  ],
};
