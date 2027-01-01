export type ShowcasePhoto = {
  src: string;
  alt: string;
};

export type ShowcaseSection = {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  href: string;
  linkLabel: string;
  photos: ShowcasePhoto[];
};

export type CityShowcaseData = {
  cityName: string;
  eyebrow: string;
  heading: string;
  intro: string;
  sections: ShowcaseSection[];
};

function makePhotos(
  cityName: string,
  items: Array<[string, string]>,
): ShowcasePhoto[] {
  return items.map(([file, caption]) => ({
    src: `/images/blog/${file}`,
    alt: `${caption} in ${cityName}`,
  }));
}

export const cityLocalShowcases: Record<"jaipur" | "pune", CityShowcaseData> = {
  jaipur: {
    cityName: "Jaipur",
    eyebrow: "Jaipur Celebration Lookbook",
    heading: "Real Decoration Styles for Jaipur Homes, Terraces & Venues",
    intro:
      "Pink City families from Vaishali Nagar, Mansarovar and Malviya Nagar to C-Scheme, Bani Park and Jagatpura book clean setups sized to apartment walls, courtyard entrances and rooftop dinners. Silver starts at Rs 1,999, Gold at Rs 4,999 and Luxury at Rs 9,999+, available daily 09:00-23:00.",
    sections: [
      {
        id: "welcome-baby",
        eyebrow: "Welcome Baby & Baby Shower",
        heading: "Welcome Baby & Naming Ceremony Setups in Jaipur",
        description:
          "Soft pastel rings, cradle-side arches and entrance trails planned for joint-family living rooms in Mansarovar, Vidhyadhar Nagar and Pratap Nagar — keeping seating and puja paths open for elders while giving parents a calm photo corner.",
        href: "/jaipur/services/baby-shower-decoration/",
        linkLabel: "View Jaipur Baby Shower & Welcome Baby Decor",
        photos: makePhotos("Jaipur", [
          ["ewd-blog-welcome-baby-01.webp", "Welcome baby home entrance balloon arch setup"],
          ["ewd-blog-welcome-baby-02.webp", "Pastel welcome baby balloon backdrop decoration"],
          ["ewd-blog-welcome-baby-03.webp", "Soft colour welcome baby room decoration"],
          ["ewd-blog-welcome-baby-04.webp", "Naming ceremony balloon arch and welcome frame"],
          ["ewd-blog-welcome-baby-05.webp", "Minimal welcome baby living room balloon setup"],
          ["ewd-blog-welcome-baby-06.webp", "Family welcome baby balloon backdrop styling"],
          ["ewd-blog-welcome-baby-07.webp", "Cute newborn home welcome balloon decoration"],
          ["ewd-blog-welcome-baby-08.webp", "Pastel ring welcome baby decoration setup"],
          ["ewd-blog-baby-shower-01.webp", "Pastel baby shower balloon backdrop decoration"],
          ["ewd-blog-baby-shower-02.webp", "Baby shower balloon arch for home gathering"],
          ["ewd-blog-baby-shower-03.webp", "Soft neutral baby shower balloon decoration"],
          ["ewd-blog-baby-shower-04.webp", "Family baby shower stage balloon styling"],
          ["ewd-blog-baby-shower-05.webp", "Warm baby shower backdrop and balloon setup"],
          ["ewd-blog-baby-shower-06.webp", "Cute themed baby shower balloon decoration"],
          ["ewd-blog-baby-shower-07.webp", "Ring backdrop baby shower balloon decoration"],
        ]),
      },
      {
        id: "proposal",
        eyebrow: "Proposal & Romantic Room",
        heading: "Proposal, Anniversary & Hotel Surprise Setups in Jaipur",
        description:
          "Discreet room styling for hotels along Tonk Road, Civil Lines and C-Scheme, plus intimate terrace surprises overlooking Jaipur evenings — warm fairy lights, petal pathways and photo strings taped safely with wall-friendly mounts.",
        href: "/jaipur/services/anniversary-decoration/",
        linkLabel: "View Jaipur Proposal & Anniversary Decor",
        photos: makePhotos("Jaipur", [
          ["ewd-blog-romantic-room-01.webp", "Romantic hotel room balloon and light surprise"],
          ["ewd-blog-romantic-room-02.webp", "Proposal room balloon arch and warm fairy lights"],
          ["ewd-blog-romantic-room-03.webp", "Bedroom surprise balloon and petal styling"],
          ["ewd-blog-romantic-room-04.webp", "Intimate couple room fairy light decoration"],
          ["ewd-blog-romantic-room-05.webp", "Canopy style romantic room balloon setup"],
          ["ewd-blog-romantic-room-06.webp", "Compact apartment romantic room surprise decor"],
          ["ewd-blog-romantic-room-07.webp", "Evening candle-style romantic balloon setup"],
          ["ewd-blog-romantic-room-08.webp", "Cozy couple surprise balloon room decoration"],
          ["ewd-blog-anniversary-01.webp", "Romantic anniversary balloon backdrop setup"],
          ["ewd-blog-anniversary-02.webp", "Warm light anniversary ring decoration"],
          ["ewd-blog-anniversary-03.webp", "Couple anniversary home balloon styling"],
          ["ewd-blog-anniversary-04.webp", "Milestone anniversary backdrop and balloons"],
          ["ewd-blog-anniversary-05.webp", "Evening anniversary surprise balloon decor"],
          ["ewd-blog-anniversary-06.webp", "Elegant champagne-tone anniversary ring setup"],
          ["ewd-blog-anniversary-07.webp", "Private dinner anniversary balloon decoration"],
        ]),
      },
      {
        id: "haldi-mehendi",
        eyebrow: "Haldi, Mehendi & Wedding",
        heading: "Haldi, Mehendi & Wedding Stage Styling in Jaipur",
        description:
          "Bright daytime setups built around haveli courtyards, lawn verandas and banquet halls across Ajmer Road, Vaishali Nagar and Jagatpura — pairing seating sightlines with floral-balloon arches for family group photographs.",
        href: "/jaipur/services/wedding-decoration/",
        linkLabel: "View Jaipur Wedding, Haldi & Mehendi Decor",
        photos: makePhotos("Jaipur", [
          ["ewd-blog-wedding-01.webp", "Floral wedding and engagement backdrop stage"],
          ["ewd-blog-wedding-02.webp", "Engagement sofa and floral arch decoration"],
          ["ewd-blog-wedding-03.webp", "Haldi and mehendi daytime function decoration"],
          ["ewd-blog-wedding-04.webp", "Reception floral and warm light stage decor"],
          ["ewd-blog-wedding-05.webp", "Wedding entrance arch and passage styling"],
          ["ewd-blog-wedding-06.webp", "Mehendi seating corner and floral backdrop"],
          ["ewd-blog-wedding-07.webp", "Festive wedding family stage decoration"],
          ["ewd-blog-wedding-08.webp", "Better together wedding stage floral backdrop"],
        ]),
      },
      {
        id: "flowers",
        eyebrow: "Flowers, Backdrops & Home",
        heading: "Floral Walls, Custom Backdrops & Home Entrances in Jaipur",
        description:
          "Clean floral pillars, ring frames and entrance arches suited for housewarmings, puja welcomes and milestone dinners in Raja Park, Nirman Nagar and Shyam Nagar — balancing fresh-look flowers with colour-matched balloons.",
        href: "/jaipur/services/custom-theme-decoration/",
        linkLabel: "View Jaipur Floral & Custom Theme Decor",
        photos: makePhotos("Jaipur", [
          ["ewd-blog-backdrop-01.webp", "White and pink floral backdrop stage decoration"],
          ["ewd-blog-backdrop-02.webp", "Red floral ring and sofa backdrop decoration"],
          ["ewd-blog-backdrop-03.webp", "Colourful garden entrance balloon and floral arch"],
          ["ewd-blog-backdrop-04.webp", "Pink fairy light outdoor balloon entrance arch"],
          ["ewd-blog-backdrop-05.webp", "Purple and gold neon ring balloon backdrop"],
          ["ewd-blog-backdrop-06.webp", "Pink and white walkway balloon arches setup"],
          ["ewd-blog-backdrop-07.webp", "Floral butterfly banquet balloon arch decor"],
          ["ewd-blog-backdrop-08.webp", "Custom theme layered balloon backdrop setup"],
          ["ewd-blog-home-01.webp", "Home entrance welcoming balloon decoration"],
          ["ewd-blog-home-02.webp", "Pastel home wall arch with balloon cutouts"],
          ["ewd-blog-home-03.webp", "Bold red black and white entrance balloon arch"],
        ]),
      },
      {
        id: "birthday-car",
        eyebrow: "Birthdays & Car Surprises",
        heading: "Birthday Parties & Car Boot Surprises in Jaipur",
        description:
          "From kids themes in Jagatpura flats to midnight car boot surprises near JLN Marg, Tonk Road and Vaishali Nagar parks — every setup fits the actual wall width or trunk height so photos stay uncluttered.",
        href: "/jaipur/services/birthday-decoration/",
        linkLabel: "View Jaipur Birthday & Car Decoration",
        photos: makePhotos("Jaipur", [
          ["ewd-blog-birthday-01.webp", "Happy Birthday neon rose heart night decoration"],
          ["ewd-blog-birthday-02.webp", "Colourful birthday balloon arch and cake table"],
          ["ewd-blog-birthday-03.webp", "Kids birthday theme balloon backdrop setup"],
          ["ewd-blog-birthday-04.webp", "Home wall birthday balloon garland decoration"],
          ["ewd-blog-birthday-05.webp", "Compact kids birthday balloon celebration setup"],
          ["ewd-blog-birthday-06.webp", "Minimal birthday ring and balloon decoration"],
          ["ewd-blog-birthday-07.webp", "Milestone birthday balloon photo corner"],
          ["ewd-blog-birthday-08.webp", "Grand birthday balloon arch venue setup"],
          ["ewd-blog-car-01.webp", "Car boot birthday balloon surprise decoration"],
          ["ewd-blog-car-02.webp", "Romantic evening car trunk balloon setup"],
          ["ewd-blog-car-03.webp", "Compact car boot light and balloon surprise"],
          ["ewd-blog-car-04.webp", "Birthday car boot flowers and balloon decor"],
          ["ewd-blog-car-05.webp", "Outdoor parking car surprise balloon setup"],
          ["ewd-blog-car-06.webp", "Night car boot fairy light balloon surprise"],
          ["ewd-blog-car-07.webp", "Proposal style car trunk balloon decoration"],
          ["ewd-blog-car-08.webp", "Custom theme car boot balloon surprise setup"],
        ]),
      },
    ],
  },
  pune: {
    cityName: "Pune",
    eyebrow: "Pune Celebration Lookbook",
    heading: "Real Decoration Styles for Pune Flats, Clubhouses & Rooftops",
    intro:
      "Families and young teams across Kothrud, Baner, Wakad, Viman Nagar, Koregaon Park, Hinjawadi, Hadapsar and Pimpri-Chinchwad plan around society lift rules and short setup windows. Every display is scaled cleanly to your flat or hall — Silver Rs 1,999, Gold Rs 4,999, Luxury Rs 9,999+, daily 09:00-23:00.",
    sections: [
      {
        id: "welcome-baby",
        eyebrow: "Welcome Baby & Dohale Jevan",
        heading: "Dohale Jevan, Baby Shower & Welcome Baby in Pune",
        description:
          "Traditional-friendly pastel corners and cradle arches designed for societies in Kothrud, Karve Nagar, Aundh and Pimple Saudagar — keeping room clear for Dohale Jevan rituals, elders' seating and crisp daylight family pictures.",
        href: "/pune/services/baby-shower-decoration/",
        linkLabel: "View Pune Baby Shower & Dohale Jevan Decor",
        photos: makePhotos("Pune", [
          ["ewd-blog-welcome-baby-01.webp", "Welcome baby home entrance balloon arch setup"],
          ["ewd-blog-welcome-baby-02.webp", "Pastel welcome baby balloon backdrop decoration"],
          ["ewd-blog-welcome-baby-03.webp", "Soft colour welcome baby room decoration"],
          ["ewd-blog-welcome-baby-04.webp", "Naming ceremony balloon arch and welcome frame"],
          ["ewd-blog-welcome-baby-05.webp", "Minimal welcome baby flat entrance balloon setup"],
          ["ewd-blog-welcome-baby-06.webp", "Family welcome baby balloon backdrop styling"],
          ["ewd-blog-welcome-baby-07.webp", "Cute newborn home welcome balloon decoration"],
          ["ewd-blog-welcome-baby-08.webp", "Pastel ring welcome baby decoration setup"],
          ["ewd-blog-baby-shower-01.webp", "Pastel baby shower balloon backdrop decoration"],
          ["ewd-blog-baby-shower-02.webp", "Dohale Jevan friendly balloon arch for home"],
          ["ewd-blog-baby-shower-03.webp", "Soft neutral baby shower balloon decoration"],
          ["ewd-blog-baby-shower-04.webp", "Clubhouse baby shower stage balloon styling"],
          ["ewd-blog-baby-shower-05.webp", "Warm baby shower backdrop and balloon setup"],
          ["ewd-blog-baby-shower-06.webp", "Cute themed baby shower balloon decoration"],
          ["ewd-blog-baby-shower-07.webp", "Ring backdrop baby shower balloon decoration"],
        ]),
      },
      {
        id: "proposal",
        eyebrow: "Proposal & Romantic Room",
        heading: "Proposal, Anniversary & Hotel Surprise Setups in Pune",
        description:
          "Quiet, non-damaging setups tailored for boutique hotels in Koregaon Park, Viman Nagar and Senapati Bapat Road as well as private apartment balconies in Baner, Balewadi and Wakad.",
        href: "/pune/services/anniversary-decoration/",
        linkLabel: "View Pune Proposal & Anniversary Decor",
        photos: makePhotos("Pune", [
          ["ewd-blog-romantic-room-01.webp", "Romantic hotel room balloon and light surprise"],
          ["ewd-blog-romantic-room-02.webp", "Proposal room balloon arch and warm fairy lights"],
          ["ewd-blog-romantic-room-03.webp", "Bedroom surprise balloon and petal styling"],
          ["ewd-blog-romantic-room-04.webp", "Hotel room fairy light surprise decoration"],
          ["ewd-blog-romantic-room-05.webp", "Canopy style romantic room balloon setup"],
          ["ewd-blog-romantic-room-06.webp", "Compact flat romantic room surprise decor"],
          ["ewd-blog-romantic-room-07.webp", "Evening warm-light romantic balloon setup"],
          ["ewd-blog-romantic-room-08.webp", "Cozy couple surprise balloon room decoration"],
          ["ewd-blog-anniversary-01.webp", "Romantic anniversary balloon backdrop setup"],
          ["ewd-blog-anniversary-02.webp", "Warm light anniversary ring decoration"],
          ["ewd-blog-anniversary-03.webp", "Couple anniversary home balloon styling"],
          ["ewd-blog-anniversary-04.webp", "Milestone anniversary backdrop and balloons"],
          ["ewd-blog-anniversary-05.webp", "Evening anniversary surprise balloon decor"],
          ["ewd-blog-anniversary-06.webp", "Elegant champagne-tone anniversary ring setup"],
          ["ewd-blog-anniversary-07.webp", "Private dinner anniversary balloon decoration"],
        ]),
      },
      {
        id: "haldi-mehendi",
        eyebrow: "Sakharpuda, Haldi & Mehendi",
        heading: "Sakharpuda, Haldi, Mehendi & Wedding Decor in Pune",
        description:
          "Soft dusty-rose, ivory and bright festive setups matched to saree palettes and hall stages across Hadapsar, Magarpatta, Deccan Gymkhana and Pimpri-Chinchwad society lawns.",
        href: "/pune/services/wedding-decoration/",
        linkLabel: "View Pune Wedding, Haldi & Mehendi Decor",
        photos: makePhotos("Pune", [
          ["ewd-blog-wedding-01.webp", "Floral wedding and Sakharpuda backdrop stage"],
          ["ewd-blog-wedding-02.webp", "Engagement sofa and floral arch decoration"],
          ["ewd-blog-wedding-03.webp", "Haldi and mehendi daytime function decoration"],
          ["ewd-blog-wedding-04.webp", "Reception floral and warm light stage decor"],
          ["ewd-blog-wedding-05.webp", "Wedding entrance arch and passage styling"],
          ["ewd-blog-wedding-06.webp", "Mehendi seating corner and floral backdrop"],
          ["ewd-blog-wedding-07.webp", "Festive wedding family stage decoration"],
          ["ewd-blog-wedding-08.webp", "Better together wedding stage floral backdrop"],
        ]),
      },
      {
        id: "flowers",
        eyebrow: "Flowers, Backdrops & Home",
        heading: "Floral Backdrops, Custom Themes & Home Corners in Pune",
        description:
          "Breathable ring frames, pastel walkway arches and floral-accent backdrops that stay neat inside society clubhouses and compact living rooms in Kharadi, NIBM, Bavdhan and Erandwane.",
        href: "/pune/services/custom-theme-decoration/",
        linkLabel: "View Pune Floral & Custom Theme Decor",
        photos: makePhotos("Pune", [
          ["ewd-blog-backdrop-01.webp", "White and pink floral backdrop stage decoration"],
          ["ewd-blog-backdrop-02.webp", "Red floral ring and sofa backdrop decoration"],
          ["ewd-blog-backdrop-03.webp", "Colourful outdoor entrance balloon and floral arch"],
          ["ewd-blog-backdrop-04.webp", "Pink fairy light garden balloon entrance arch"],
          ["ewd-blog-backdrop-05.webp", "Purple and gold neon ring balloon backdrop"],
          ["ewd-blog-backdrop-06.webp", "Pink and white walkway balloon arches setup"],
          ["ewd-blog-backdrop-07.webp", "Floral butterfly banquet balloon arch decor"],
          ["ewd-blog-backdrop-08.webp", "Custom theme layered balloon backdrop setup"],
          ["ewd-blog-home-01.webp", "Apartment entrance welcoming balloon decoration"],
          ["ewd-blog-home-02.webp", "Pastel home wall arch with balloon cutouts"],
          ["ewd-blog-home-03.webp", "Bold red black and white entrance balloon arch"],
        ]),
      },
      {
        id: "birthday-car",
        eyebrow: "Birthdays & Car Surprises",
        heading: "Birthday Parties & Car Boot Surprises in Pune",
        description:
          "Kids theme birthdays, milestone 60th celebrations and late-evening car boot surprises staged cleanly around parking bays and flat hallways in Hinjawadi, Wakad, Baner and Kothrud.",
        href: "/pune/services/birthday-decoration/",
        linkLabel: "View Pune Birthday & Car Decoration",
        photos: makePhotos("Pune", [
          ["ewd-blog-birthday-01.webp", "Happy Birthday neon rose heart night decoration"],
          ["ewd-blog-birthday-02.webp", "Colourful birthday balloon arch and cake table"],
          ["ewd-blog-birthday-03.webp", "Kids birthday theme balloon backdrop setup"],
          ["ewd-blog-birthday-04.webp", "Home wall birthday balloon garland decoration"],
          ["ewd-blog-birthday-05.webp", "Compact kids birthday balloon celebration setup"],
          ["ewd-blog-birthday-06.webp", "Minimal birthday ring and balloon decoration"],
          ["ewd-blog-birthday-07.webp", "Milestone birthday balloon photo corner"],
          ["ewd-blog-birthday-08.webp", "Grand birthday balloon arch venue setup"],
          ["ewd-blog-car-01.webp", "Car boot birthday balloon surprise decoration"],
          ["ewd-blog-car-02.webp", "Romantic evening car trunk balloon setup"],
          ["ewd-blog-car-03.webp", "Compact car boot light and balloon surprise"],
          ["ewd-blog-car-04.webp", "Birthday car boot flowers and balloon decor"],
          ["ewd-blog-car-05.webp", "Outdoor parking car surprise balloon setup"],
          ["ewd-blog-car-06.webp", "Night car boot fairy light balloon surprise"],
          ["ewd-blog-car-07.webp", "Proposal style car trunk balloon decoration"],
          ["ewd-blog-car-08.webp", "Custom theme car boot balloon surprise setup"],
        ]),
      },
    ],
  },
};
