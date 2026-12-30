export type ServicePage = {
  slug: string;
  name: string;
  heading: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  image: string;
  imageAlt: string;
  highlights: { title: string; text: string }[];
  projectSlugs: string[];
};

// Copy here describes work shown in the portfolio. Keep it that way: add a
// claim only once there is a finished project (or Conner's say-so) behind it.
export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "bathroom-remodeling",
    name: "Bathroom Remodeling",
    heading: "Bathroom Remodeling in Hudson, Ohio",
    metaTitle: "Bathroom Remodeling in Hudson, Ohio | CMM Contracting Solutions",
    metaDescription:
      "Bathroom remodeling in Hudson, Twinsburg, Cuyahoga Falls, and Northeast Ohio. See real shower, tile, and vanity projects and request a free consultation.",
    intro:
      "Bathrooms are the work we show most. From one dated shower to two full baths in the same project, we take the old room out and rebuild it into one you'll enjoy using every day.",
    image: "/images/portfolio/twinsburg-master-guest-bath-remodel/after-1.jpg",
    imageAlt: "Remodeled bathroom with gray tile tub surround in Twinsburg, Ohio",
    highlights: [
      {
        title: "Showers & Tubs",
        text: "Tiled surrounds, walk-in showers, soaking tubs, glass doors, and rain showers.",
      },
      {
        title: "Vanities & Fixtures",
        text: "Single and double vanities, with fixtures and lighting that match.",
      },
      {
        title: "Full Gut Remodels",
        text: "When a surface update won't do it, we take the room down to the studs and rebuild.",
      },
    ],
    projectSlugs: [
      "twinsburg-master-guest-bath-remodel",
      "twinsburg-master-bath-remodel",
      "cuyahoga-falls-bathroom-remodel",
    ],
  },
  {
    slug: "kitchen-remodeling",
    name: "Kitchen Remodeling",
    heading: "Kitchen Remodeling in Hudson, Ohio",
    metaTitle: "Kitchen Remodeling in Hudson, Ohio | CMM Contracting Solutions",
    metaDescription:
      "Kitchen remodeling and updates in Hudson and Northeast Ohio, including custom range hoods and tile backsplashes. Request a free consultation.",
    intro:
      "The kitchen is where everyone ends up. Sometimes it needs a remodel, and sometimes the right few changes to what you already have will do it. We'll tell you honestly which one we see.",
    image: "/images/portfolio/kitchen-range-hood-backsplash/after-1.jpg",
    imageAlt: "Kitchen with custom wood range hood and tile backsplash",
    highlights: [
      {
        title: "Backsplashes",
        text: "New tile backsplashes, set and grouted to finish the room.",
      },
      {
        title: "Custom Range Hoods",
        text: "Wood range hoods built to fit your kitchen and give it a focal point.",
      },
      {
        title: "Updates That Keep Your Cabinets",
        text: "If your cabinetry is worth keeping, we can design the update around it.",
      },
    ],
    projectSlugs: ["kitchen-range-hood-backsplash"],
  },
  {
    slug: "tile-and-flooring",
    name: "Tile & Flooring",
    heading: "Tile & Flooring in Hudson, Ohio",
    metaTitle: "Tile & Flooring in Hudson, Ohio | CMM Contracting Solutions",
    metaDescription:
      "Tile and flooring in Hudson and Northeast Ohio: shower and bathroom tile, kitchen backsplashes, and metallic epoxy garage floors. Free consultations.",
    intro:
      "Floors and tile take the most wear in the house, and they're the first thing you notice when they're off. We put the time into the prep, so the finish looks right.",
    image: "/images/portfolio/twinsburg-master-bath-remodel/after-2.jpg",
    imageAlt: "Large-format marble-look shower tile in Twinsburg, Ohio",
    highlights: [
      {
        title: "Shower & Bath Tile",
        text: "Tiled shower walls and surrounds, including large-format marble-look tile.",
      },
      {
        title: "Kitchen Tile",
        text: "Full tile backsplashes that tie the counters and cabinets together.",
      },
      {
        title: "Epoxy Floors",
        text: "Concrete ground down and finished in marbled metallic epoxy.",
      },
    ],
    projectSlugs: [
      "metallic-epoxy-garage-floor",
      "twinsburg-master-bath-remodel",
      "kitchen-range-hood-backsplash",
    ],
  },
  {
    slug: "basement-finishing",
    name: "Basement Finishing",
    heading: "Basement Finishing in Hudson, Ohio",
    metaTitle: "Basement Finishing in Hudson, Ohio | CMM Contracting Solutions",
    metaDescription:
      "Basement finishing in Hudson and Northeast Ohio, from unfinished space to custom bar and lounge. See a finished project and request a free consultation.",
    intro:
      "An unfinished basement is a whole floor of your house waiting for a purpose. Tell us how you want to use it, and we'll build a room people actually want to go downstairs for.",
    image: "/images/portfolio/custom-basement-bar-lounge/after-1.jpg",
    imageAlt: "Finished basement with a custom stone-front wet bar",
    highlights: [
      {
        title: "Bars & Lounges",
        text: "Custom wet bars and seating areas made for having people over.",
      },
      {
        title: "Walls With Character",
        text: "Stone fronts, cedar planks, and details that don't feel like a basement.",
      },
      {
        title: "Unfinished to Done",
        text: "We can start from bare concrete and framing and carry it through to the finishes.",
      },
    ],
    projectSlugs: ["custom-basement-bar-lounge"],
  },
];
