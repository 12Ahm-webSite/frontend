const en = {
  brand: {
    name: "Lithos",
  },
  nav: {
    course: "Course",
    fieldGuides: "Field Guides",
    geology: "Geology",
    plans: "Plans",
    liveTour: "Live Tour",
    signUp: "Sign Up",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLanguage: "العربية",
    home: "Home",
  },
  hero: {
    line1: "Layers hold",
    line2: "tales of time",
    blurb:
      "Every layer of sediment records a chapter of our planet, from ancient seabeds to drifting ash, layered across millions of years beneath us.",
    cta: "Start Digging",
    sub:
      "Our interactive maps let you peel back the crust to trace how stones, fossils, and deep time combine to shape the ground beneath your feet.",
  },
  signUp: {
    title: "Join Lithos",
    subtitle:
      "Create an account to save dig sites, follow field guides, and pick up where you left off across devices.",
    fullName: "Full name",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm password",
    submit: "Create account",
    haveAccount: "Already have an account?",
    signIn: "Sign in",
    back: "Back to home",
    terms: "By creating an account you agree to our Terms and Privacy Policy.",
  },
  footer: {
    rights: "All rights reserved.",
  },
  fieldGuides: {
    kicker: "Field Guides",
    title: "Hand-picked routes into the field",
    intro:
      "Curated by working geologists, our field guides take you to outcrops, quarries and coastlines where the rocks do the talking. Each guide ships with a downloadable map, a packing list, and the questions to ask once you're there.",
    cta: "Browse all guides",
    cards: [
      {
        title: "Wadi Rum, Jordan",
        region: "Middle East · 3 days",
        level: "Beginner",
        blurb: "Walk through the red sandstone that hides Cambrian trackways and Neolithic inscriptions.",
      },
      {
        title: "Lofoten, Norway",
        region: "Arctic · 5 days",
        level: "Intermediate",
        blurb: "Trace the scars of the Caledonian orogeny across granite cliffs above the Norwegian Sea.",
      },
      {
        title: "Atacama, Chile",
        region: "South America · 7 days",
        level: "Advanced",
        blurb: "A hyperarid traverse through one of the best-exposed volcanic arcs on Earth.",
      },
    ],
    levels: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
  },
  geology: {
    kicker: "Geology",
    title: "The science beneath your boots",
    intro:
      "A reading list that turns the planet into a textbook. From mineralogy to plate tectonics, our editors pick the chapters, papers and field notes that actually change how you see the ground.",
    cta: "Open the library",
    chapters: [
      {
        tag: "01 · Minerals",
        title: "The building blocks",
        body: "A field-tested primer on silicates, carbonates and the obscure oxides that quietly run modern industry.",
      },
      {
        tag: "02 · Rocks",
        title: "Igneous, sedimentary, metamorphic",
        body: "How pressure, temperature and time conspire to turn sand into quartzite and mud into slate.",
      },
      {
        tag: "03 · Time",
        title: "Stratigraphy and the deep record",
        body: "Read the layers like a stack of postcards from a planet that refuses to stay still.",
      },
      {
        tag: "04 · Tectonics",
        title: "The moving map",
        body: "Why your continent used to be somewhere else, and what that means for the rocks under your city.",
      },
    ],
  },
  plans: {
    kicker: "Plans",
    title: "Pick the depth you want to dig",
    intro:
      "Whether you're a curious hiker or a working professional, there's a Lithos tier that fits the way you explore. Cancel anytime, switch anytime, keep your saved sites either way.",
    cta: "Compare features",
    billing: { month: "Monthly", year: "Yearly · save 20%" },
    tiers: [
      {
        name: "Pebble",
        price: { month: 0, year: 0 },
        tagline: "For the casually curious.",
        features: [
          "Browse all field guides",
          "Read the geology library",
          "Save up to 5 sites",
        ],
        cta: "Start free",
        featured: false,
      },
      {
        name: "Stratum",
        price: { month: 12, year: 10 },
        tagline: "For weekend geologists.",
        features: [
          "Everything in Pebble",
          "Offline maps and guides",
          "Unlimited saved sites",
          "Quarterly printed map",
        ],
        cta: "Choose Stratum",
        featured: true,
      },
      {
        name: "Mantle",
        price: { month: 39, year: 31 },
        tagline: "For working professionals.",
        features: [
          "Everything in Stratum",
          "Live tour replays",
          "Team workspaces",
          "Priority field-guide requests",
        ],
        cta: "Choose Mantle",
        featured: false,
      },
    ],
  },
  liveTour: {
    kicker: "Live Tour",
    title: "Walk the outcrop without leaving home",
    intro:
      "Every Thursday at 19:00 UTC, a Lithos field geologist goes live from somewhere on the planet — with a 4K camera on the rock, a second camera on their face, and a chat that actually answers questions.",
    cta: "Reserve your seat",
    next: "Next live tour",
    schedule: [
      { date: "Thu · 19:00 UTC", title: "Bryce Canyon hoodoos, USA", host: "Maya Okafor" },
      { date: "Thu · 19:00 UTC", title: "Volcanic piton de la Fournaise, Réunion", host: "Hugo Lemaire" },
      { date: "Thu · 19:00 UTC", title: "Karst caves of Škocjan, Slovenia", host: "Jure Novak" },
    ],
    features: [
      { title: "Real outcrops", body: "Not stock footage — every camera is on a real rock, somewhere you could fly to next week." },
      { title: "Two-way chat", body: "Ask the geologist anything; the chat is moderated by a second host so nothing gets lost." },
      { title: "Replay forever", body: "Missed it? The recording lands in your library the next morning, indexed by the exact outcrop." },
    ],
  },
  common: {
    backToHome: "Back to home",
    exploreMore: "Explore more",
    learnMore: "Learn more",
  },
  marquee: {
    items: [
      "Granite · 2.7 Ga",
      "Mica schist",
      "Basalt columns",
      "Caledonian orogeny",
      "Stromatolites",
      "Hoodoos",
      "Karst dissolution",
      "Pillow lava",
      "Glacial striations",
      "Migmatite",
      "Erg deposition",
      "Tephra fall",
    ],
  },
};

export type Translations = typeof en;
export default en;