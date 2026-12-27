type NavbarExternalLinks = {
  products: Array<{
    label: string;
    sub: string;
    href: string;
    external: boolean;
    /** Optional highlighted pill shown beside the label (e.g. OPEN SOURCE). */
    badge?: string;
  }>;
};

// Channel/profile links (LinkedIn, GitHub, ...) live in src/data/channels.ts, the single source of truth.
// Co-Dialectic leads the list: it is the open-source product, highlighted with an OPEN SOURCE pill.
export const NAVBAR_EXTERNAL_LINKS: NavbarExternalLinks = {
  products: [
    { label: 'Co-Dialectic', sub: 'AI coaching protocol & prompt/context optimizer. Free and open source.', href: '/open-source', external: false, badge: 'Open Source' },
    { label: 'xHumanOS', sub: 'Career intelligence for individuals', href: 'https://exponentialos.io/xhumanOS/', external: true },
    { label: 'xTeamOS', sub: 'Team performance & culture', href: 'https://exponentialos.io/xteamos/', external: true },
    { label: 'xos.name', sub: 'Namespace & brand hub', href: 'https://xos.name', external: true },
    { label: 'Open Source / GitHub', sub: 'Source code on GitHub (AGPL-3.0)', href: 'https://github.com/Exponential-OS/prompt-engineering-in-action', external: true },
  ],
};
