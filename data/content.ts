/**
 * Long-form editorial copy.
 *
 * `pending: true` blocks are slots for APPROVED text from Sea_Wolf_Website_Master_v2.docx.
 * The client document was not available at build time, so these render as clearly
 * marked placeholders instead of invented copy. Paste the approved paragraphs into
 * `paragraphs` and set `pending: false`.
 */
export type CopyBlock = {
  pending: boolean;
  source: string;        // where in the client doc this comes from
  paragraphs: string[];
  pullQuote?: string;
};

export const brandIntro = {
  headline: "More Than Daycare. A Retreat Designed Around Dogs.",
  paragraphs: [
    "Sea Wolf Retreat is a boutique, nature-inspired canine daycare in Hastings, Florida, created for medium and large dogs in the greater St. Augustine area.",
    "Instead of indoor runs and rubber floors, days here unfold on natural grass and beneath mature shade trees — with room to explore, socialize in smaller compatibility-based groups, exercise natural instincts, make choices and, just as importantly, relax.",
  ],
};

export const aboutPillars = [
  { title: "Natural grass & expansive space", text: "Real ground underfoot and room for bigger dogs to move." },
  { title: "Mature shade trees", text: "Live oaks and Spanish moss for natural, dappled shade." },
  { title: "Smaller, compatible groups", text: "Groups formed around temperament and play style." },
  { title: "Supervised recreation", text: "Attentive supervision throughout the day." },
  { title: "Natural enrichment", text: "Opportunities to sniff, explore and make choices." },
  { title: "Indoor relaxation", text: "A climate-controlled space to rest and recharge." },
];

export const founder = {
  name: null as string | null, // TODO(client): founder's name as it should appear
  role: "Founder, Sea Wolf Retreat",
  portrait: "/images/founder/founder-portrait.png" as string | null, // authentic, client-supplied
  withDog: "/images/founder/founder-with-dog.jpg" as string | null,
  bio: {
    pending: true,
    source: "Meet the Founder — approved founder biography",
    paragraphs: [],
  } as CopyBlock,
  why: {
    pending: true,
    source: "Why I Created Sea Wolf Retreat",
    paragraphs: [],
  } as CopyBlock,
};

export const nameStory: CopyBlock = {
  pending: true,
  source: "The Story Behind Our Name",
  paragraphs: [],
};

export const aboutCopy: CopyBlock = {
  pending: true,
  source: "About Sea Wolf Retreat",
  paragraphs: [],
};

export const givingBack = {
  headline: "Every Dog Deserves a Day Like This.",
  intro:
    "Animal welfare is part of why Sea Wolf Retreat exists. Our goal is to share the retreat with dogs who need it most.",
  goal:
    "As a goal, we hope to welcome an eligible shelter dog for a complimentary day of recreation, enrichment and companionship — a day of grass, shade and kindness away from the kennel.",
  status:
    "This program is a goal, not yet an active partnership. It depends on establishing rescue partnerships and on each dog's safe compatibility with our groups. We'll share updates once a partnership is confirmed.",
  values: [
    { title: "Recreation", text: "Time outdoors on natural grass." },
    { title: "Enrichment", text: "New scents, space and gentle stimulation." },
    { title: "Companionship", text: "Kind attention — and compatible friends." },
  ],
  copy: { pending: true, source: "Giving Back — approved text", paragraphs: [] } as CopyBlock,
};
