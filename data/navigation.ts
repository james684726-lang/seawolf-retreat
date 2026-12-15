export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const mainNav: NavItem[] = [
  {
    label: "The Retreat",
    href: "/explore",
    children: [
      { label: "Explore the Retreat", href: "/explore", description: "Eight spaces, from The Meadow to The Lookout" },
      { label: "Daycare Experience", href: "/daycare", description: "How a day at Sea Wolf unfolds" },
      { label: "Our Retreat in Motion", href: "/videos", description: "Videos from the property" },
    ],
  },
  { label: "Rates", href: "/rates" },
  {
    label: "Experiences",
    href: "/experiences",
    children: [
      { label: "Premium Experiences", href: "/experiences", description: "Sniffaris, private adventures & portraits" },
      { label: "The Retreat Kitchen", href: "/kitchen", description: "Small-batch frozen treats" },
    ],
  },
  {
    label: "Our Story",
    href: "/about",
    children: [
      { label: "About Sea Wolf Retreat", href: "/about" },
      { label: "Meet the Founder", href: "/founder" },
      { label: "Why I Created Sea Wolf Retreat", href: "/founder#why" },
      { label: "The Story Behind Our Name", href: "/our-story" },
      { label: "Giving Back", href: "/giving-back" },
    ],
  },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "The Retreat",
    links: [
      { label: "Explore the Retreat", href: "/explore" },
      { label: "Daycare Experience", href: "/daycare" },
      { label: "Rates & Packages", href: "/rates" },
      { label: "Videos", href: "/videos" },
    ],
  },
  {
    title: "Experiences",
    links: [
      { label: "Premium Experiences", href: "/experiences" },
      { label: "The Retreat Kitchen", href: "/kitchen" },
    ],
  },
  {
    title: "Our Story",
    links: [
      { label: "About", href: "/about" },
      { label: "Meet the Founder", href: "/founder" },
      { label: "Behind Our Name", href: "/our-story" },
      { label: "Giving Back", href: "/giving-back" },
      { label: "Contact & Enrollment", href: "/contact" },
    ],
  },
];
