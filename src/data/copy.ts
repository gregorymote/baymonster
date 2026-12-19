// Visitor-facing text. Paragraphs in a list render in order.
export const labels = {
  skip: "Skip to content",
  nav: "Main navigation",
  footer: "Footer",
  menu: "Menu",
  home: "Home",
  evidence: "Evidence",
  theories: "Theories",
  faq: "FAQ",
  awareness: "Raise Awareness",
  about: "About",
  contact: "Email us",
  social: "Follow Bay Monster",
  location: "Ocean City, New Jersey",
  brand: "Bay Monster",
  review: "Review the evidence",
  view: "View evidence",
  seeTheories: "Explore the theories",
};

export const home = {
  title: "Bay Monster | Ocean City, New Jersey",
  description: "Who is Bay Monster? Our inconclusive investigation into the marshes and back bays of Ocean City, New Jersey, in photographs.",
  heading: "Is there a monster in the OCNJ Bay?",
  lead: "There could be. It’d be foolish not to at least explore the possibility given science and time and what not. Research is still inconclusive and we can not confidently confirm nor deny its existence. You’ll have to draw your own conclusions.",
  illustrationAlt: "Illustration of a winding channel through a salt marsh at sunset. A red-winged blackbird perches on a reed and an osprey sits on a distant nest.",
  figure: "Fig. 1",
  caption: "An AI-generated illustration of the bay to set the scene.",
  who: "Who is Bay Monster?",
  intro: "We’ve narrowed it down to three possibilities.",
  possibilities: [
    {
      slug: "the-blind-spot",
      illustration: "fish",
      title: "An undiscovered animal",
      summary: "A small animal could live among the reeds for years without being seen. We may have a photograph of its head.",
    },
    {
      slug: "the-shortcut",
      illustration: "boat",
      title: "Ordinary bay activity",
      summary: "From this far away, a boat, a jet ski and Bay Monster all look about the same.",
    },
    {
      slug: "the-waterline",
      illustration: "portal",
      title: "An interdimensional visitor",
      summary: "When the tide comes in, our bay may briefly meet a bay in another dimension.",
    },
  ] as const,
  photos: "The evidence",
  investigation: "We’ve circled the parts we’re least sure about.",
  action: "What can we do?",
  pitch: [
    "We can neither confirm nor deny that Bay Monster exists. At this point, all we can do is raise awareness so everyone in Ocean City can review the evidence and draw their own conclusions.",
    "Wear a sweatshirt to spread the word.",
  ],
  questions: "Frequently asked questions",
  faq: [
    [
      "Is Bay Monster real?",
      "We honestly don’t know. At this point, there’s no strong evidence to prove otherwise.",
    ],
    [
      "How many Bay Monsters are there?",
      "Current research points to 0 or more.",
    ],
    [
      "What does Bay Monster look like?",
      "Some say it looks like a blurry jet ski. Others say it looks like a seagull struggling to catch a fish. If you think you’ve seen it, you probably haven’t.",
    ],
    [
      "Is believing in Bay Monster against my religion?",
      "It depends. Most likely not, but you should consult your local clergy before committing to anything serious. Especially theory 3.",
    ],
    [
      "Is Bay Monster just a cool merch brand?",
      "No. The cool merch serves the very necessary purpose of spreading awareness among residents and visitors in Ocean City, New Jersey.",
    ],
    [
      "Where can I buy merch to raise awareness?",
      "The crewnecks are not available for purchase yet as we are still testing the waters. To help us gauge interest, please subscribe to our mailing list and you will be the first to know when they go up on sale.",
    ],
    [
      "Is Bay Monster a nonprofit?",
      "No… well, not intentionally, at least.",
    ],
  ],
};

export const evidence = {
  next: "Next photograph",
  draft: "Draft example",
  record: "Record",
  breadcrumb: "Breadcrumb",
  published: "Published",
  captured: "Photographed",
  credit: "Photo by",
  interpretation: "Our interpretation",
  markings: "Show circle and enlargement",
  explanation: "Ordinary explanation",
  back: "Back to the evidence",
};

export const crewnecks = {
  alt: "White and oatmeal crewneck sweatshirts with the Bay Monster, Ocean City, NJ badge embroidered on the chest.",
  title: "Crewneck mailing list",
  pending: "Signups open soon.",
  invitation: "Get an email when Bay Monster crewnecks go on sale.",
  email: "Email address",
  notify: "Notify me",
  unavailable: "The signup form couldn’t load. Please enable JavaScript or try again later.",
  privacy: "We’ll only use your email for this announcement. You can unsubscribe at any time.",
};

export const about = {
  heading: "About Bay Monster",
  paragraphs: [
    "The goal of this effort is to raise awareness of Bay Monster, a creature believed to inhabit the back bays of Ocean City, New Jersey.",
    "Photographs document possible sightings in the marshes and tidal channels. Each photo includes a close-up so residents and visitors can review the evidence and draw their own conclusions.",
  ],
};

export const missing = {
  heading: "This page has not been located.",
  message: "We have elected to keep looking.",
  return: "Back to the homepage",
};
