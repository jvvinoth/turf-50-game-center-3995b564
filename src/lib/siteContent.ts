/**
 * Turf 50 Game Center - Site Content
 * All copy, data, and asset URLs for the marketing site
 */

export const siteContent = {
  meta: {
    title: "Turf 50 Game Center | Mannargudi's Premier PS5 Arena",
    description: "Mannargudi's only PS5 gaming arena. Where Thanjai legends compete, conquer, and claim glory. Next-gen gaming, weekly tournaments, and squad sessions.",
  },

  hero: {
    badge: "NEXT GEN EXPERIENCE",
    headline: ["WARRIORS", "RISE HERE"],
    subtext: "Mannargudi's only PS5 arena. Where Thanjai legends compete, conquer, and claim glory. Every battle counts.",
    ctaPrimary: "BOOK YOUR BATTLE",
    ctaSecondary: "View Tournaments →",
    trustIndicator: "50+ Warriors Compete Weekly",
    visualPlaceholder: "PS5",
  },

  whySection: {
    overline: "THE ARENA",
    headline: "Born From Thanjai Pride",
    description: "We're not just a gaming center. We're Mannargudi's warrior arena — where every PS5 session honors Thanjavur heritage and every player fights for regional glory.",
    features: [
      {
        icon: "Gamepad2",
        title: "PS5 Next-Gen Power",
        body: "Latest AAA titles. 4K graphics. Ray tracing. DualSense haptics. The complete PlayStation 5 experience — no compromises.",
      },
      {
        icon: "Trophy",
        title: "Competitive Arena",
        body: "Weekly tournaments. Live leaderboards. Cash prizes. This is where Mannargudi's best prove their skill and earn bragging rights.",
      },
      {
        icon: "Users",
        title: "Squad Sessions",
        body: "Private bookings for birthdays, team events, or epic friend battles. Reserve the full arena and own the night.",
      },
    ],
  },

  games: {
    overline: "THE BATTLEFIELD",
    headline: "Choose Your Battle",
    description: "From Thanjavur's own warrior saga to the world's biggest AAA titles — every game runs at peak PS5 performance.",
    featured: {
      badge: "EXCLUSIVE EARLY ACCESS",
      title: "Son of Thanjai",
      description: "Play as a warrior from the legendary Chola dynasty. This Tamil-language action RPG celebrates our heritage with brutal combat, historical accuracy, and stunning visuals built for PS5. Early access exclusive to Turf 50.",
      specs: ["Single Player Campaign", "Tamil Voice Acting", "Ray-Traced Graphics", "Chola Era Battles"],
    },
    popular: [
      { title: "EA Sports FC 24", genre: "Sports" },
      { title: "Call of Duty: MW III", genre: "FPS" },
      { title: "Tekken 8", genre: "Fighting" },
      { title: "Spider-Man 2", genre: "Action" },
      { title: "God of War Ragnarök", genre: "Action/Adventure" },
      { title: "Gran Turismo 7", genre: "Racing" },
      { title: "Mortal Kombat 1", genre: "Fighting" },
      { title: "Fortnite", genre: "Battle Royale" },
    ],
  },

  tournaments: {
    overline: "COMPETE",
    headline: "Prove Your Skill",
    description: "Weekly tournaments with real prizes. Climb the leaderboard. Earn respect. This is where Mannargudi crowns its champions.",
    upcoming: [
      {
        title: "FC 24 Weekend League",
        date: "Every Saturday",
        time: "6:00 PM - 10:00 PM",
        prize: "₹5,000 Prize Pool",
        format: "16-player knockout",
        status: "Open Registration",
      },
      {
        title: "Tekken 8 Masters",
        date: "First Sunday Monthly",
        time: "4:00 PM - 9:00 PM",
        prize: "₹8,000 Prize Pool",
        format: "Double elimination",
        status: "Next: Feb 4",
      },
      {
        title: "COD Team Battle",
        date: "Last Friday Monthly",
        time: "7:00 PM - 11:00 PM",
        prize: "₹10,000 Prize Pool",
        format: "4v4 Teams",
        status: "Next: Jan 26",
      },
    ],
    cta: "Register via WhatsApp",
  },

  pricing: {
    overline: "RATES",
    headline: "Clear. Simple. Fair.",
    description: "No hidden fees. No membership required. Pay for what you play.",
    plans: [
      {
        name: "Hourly Session",
        price: "₹100",
        period: "per hour",
        features: [
          "Full PS5 access",
          "Any available game",
          "DualSense controller",
          "4K gaming experience",
          "Comfortable seating",
        ],
        highlight: false,
      },
      {
        name: "Day Pass",
        price: "₹600",
        period: "unlimited gaming",
        features: [
          "10 AM - 10 PM access",
          "All games unlocked",
          "Priority seating",
          "Free refreshments",
          "Tournament eligibility",
          "Best value for serious gamers",
        ],
        highlight: true,
        badge: "MOST POPULAR",
      },
      {
        name: "Squad Booking",
        price: "₹800",
        period: "per hour (4 players)",
        features: [
          "Private arena session",
          "Multiplayer titles",
          "Birthday packages available",
          "Flexible scheduling",
          "Group tournaments",
        ],
        highlight: false,
      },
    ],
  },

  contact: {
    overline: "LOCATION",
    headline: "Find The Arena",
    description: "Walk-ins welcome. Bookings recommended for peak hours and tournaments.",
    details: {
      address: "Turf 50 Game Center, Main Road, Mannargudi, Thiruvarur District, Tamil Nadu 614001",
      hours: [
        { days: "Monday - Friday", time: "2:00 PM - 11:00 PM" },
        { days: "Saturday - Sunday", time: "10:00 AM - 11:00 PM" },
      ],
      phone: "+91 XXXXX XXXXX",
      whatsapp: "+91 XXXXX XXXXX",
    },
    cta: "Message on WhatsApp",
  },

  footer: {
    tagline: "Where Thanjai warriors rise.",
    social: {
      instagram: "#",
      facebook: "#",
      youtube: "#",
    },
    links: [
      { label: "Game Lineup", href: "#games" },
      { label: "Tournaments", href: "#tournaments" },
      { label: "Pricing", href: "#pricing" },
      { label: "Contact", href: "#contact" },
    ],
    copyright: "© 2024 Turf 50 Game Center. Mannargudi, Tamil Nadu.",
  },
} as const;

export type SiteContent = typeof siteContent;
