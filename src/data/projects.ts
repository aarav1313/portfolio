export type ProjectLinkKind = "appstore" | "playstore" | "instagram" | "web";

export interface ProjectLink {
  kind: ProjectLinkKind;
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  outcome: string;
  tags: string[];
  image?: string;
  /** Optional object-position for the card image (e.g. "center 65%" to show more of the bottom). */
  imagePosition?: string;
  /** How the card image sits in its frame. Logos want "contain", photos want "cover". */
  imageFit?: "cover" | "contain";
  /** Optional label shown beside the title (e.g. "Building..."). */
  status?: string;
  /** Accent colour token used across the card + detail page. */
  accent: "flame" | "citrus" | "violet" | "mint";
  /** Short kicker shown above the title on the card. */
  kicker: string;
  /** Headline stats shown on the detail page. */
  stats?: { value: string; label: string }[];
  /** Store / profile links rendered as icon buttons. */
  links?: ProjectLink[];
  /** Longer description for the project detail page. Use \n for paragraphs. */
  content: string;
  /** Paths to UI/screenshot images for the detail page (in public folder). */
  uiImages: string[];
  /** Optional titles for each UI image (same order as uiImages). */
  uiImageTitles?: string[];
  /** Aspect ratio for gallery items. Defaults to a phone screen. */
  galleryAspect?: string;
  /** Label above the gallery. */
  galleryLabel?: string;
}

export const projects: Project[] = [
  {
    slug: "instagram",
    title: "Bengaluru on Film",
    status: "Ongoing",
    accent: "flame",
    kicker: "Branding & Filming",
    outcome:
      "Grew a Bangalore-focused Instagram page to 15k followers and 5M+ views in under 90 days — ideating, scripting, shooting and cutting every frame.",
    tags: ["Content", "Brand", "Filming", "Editing"],
    image: "/insta-cover.svg",
    imageFit: "cover",
    stats: [
      { value: "15K", label: "followers" },
      { value: "5M+", label: "views" },
      { value: "<90", label: "days" },
    ],
    content: `A city page about Bengaluru that started as a weekend experiment and turned into a real audience. I handle the whole pipeline myself — finding the story, writing the script, shooting it, cutting it, and writing the hook that makes someone stop scrolling.

In under 90 days it crossed 15,000 followers and 5 million+ views, built entirely on organic reach. The thing that worked wasn't a trick, it was treating each reel like a tiny film: a cold open, a turn, and a reason to send it to a friend.

That audience turned into brand work. I partner with brands on narrative-driven campaigns and lead them end-to-end — concept, shot list, on-ground filming, edit and delivery — so the ad feels like an episode of the page rather than an interruption of it.`,
    uiImages: ["/insta1.jpg", "/insta2.jpg", "/insta3.jpg"],
    galleryAspect: "9 / 16",
    galleryLabel: "From the feed",
  },
  {
    slug: "shelfie",
    title: "Shelfie!",
    accent: "mint",
    kicker: "iOS & Android App",
    outcome:
      "A cozy digital bookshelf where readers decorate, arrange and show off their collection. Designed, built and shipped end-to-end to both app stores.",
    tags: ["Aesthetic", "Personalization", "Sharing"],
    image: "/shelfie-logo.jpg",
    imageFit: "cover",
    stats: [
      { value: "10K", label: "impressions" },
      { value: "500", label: "downloads" },
      { value: "5", label: "paying users" },
    ],
    links: [
      {
        kind: "appstore",
        label: "App Store",
        href: "https://apps.apple.com/us/app/shelfie-cozy-book-reader/id6761519002",
      },
      {
        kind: "playstore",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.xario.shelfie",
      },
    ],
    content: `Shelfie! is a cozy, aesthetic digital bookshelf app that lets readers create personalized spaces for their book collections. Designed with customization and visual expression at its core, the app lets users organize books, style their shelves, and showcase their reading identity in a clean, Instagrammable way.

Built end-to-end from concept to launch as a cross-platform app on iOS and Android, Shelfie! focuses on thoughtful UX, modular layouts, and a calming, design-forward experience for modern readers.

Post-launch I scaled it into a revenue-generating product through organic growth marketing, user feedback loops, and continuous iteration on the shelf customization system.`,
    uiImages: ["/Shelfie1.jpg", "/Shelfie2.jpg", "/Shelfie3.jpg", "/Shelfie4.jpg"],
    galleryAspect: "1242 / 2688",
    galleryLabel: "Inside the app",
  },
  {
    slug: "quizz",
    title: "Qu!zz",
    status: "Building...",
    accent: "violet",
    kicker: "Realtime Multiplayer",
    outcome:
      "A real-time multiplayer trivia app inspired by QuizUp, built around competitive gameplay and the social energy of playing against a stranger at 1am.",
    tags: ["Multiplayer", "Social", "Trivia"],
    image: "/quizz-logo.jpg",
    imageFit: "cover",
    content: `Qu!zz is a real-time multiplayer trivia app currently in development, built for fast, competitive quiz battles between friends and strangers. Inspired by the social energy of QuizUp, it focuses on live matchmaking, leaderboards, and engaging social mechanics.

The app is being built from the ground up with multiple categories, power-ups, and progression systems to drive replayability. I'm leading product and design end-to-end while working across the stack to take the MVP from concept toward launch.`,
    uiImages: ["/quizz1.png", "/quizz2.png", "/quizz3.png", "/quizz4.png"],
    uiImageTitles: ["Home screen", "Topic screen", "Profile screen", "Gameplay screen"],
  },
  {
    slug: "drift-rush",
    title: "Drift Rush",
    accent: "citrus",
    kicker: "Unity Game",
    imagePosition: "center 75%",
    outcome:
      "A hypercasual reflex game where you smash through obstacles and opponents as the chaos ramps up — picked up by Voodoo and SayGames.",
    tags: ["Unity", "Hypercasual", "Game Dev", "C#"],
    image: "/drift-logo.jpg",
    imageFit: "cover",
    stats: [
      { value: "$20K", label: "publishing base" },
      { value: "2", label: "publisher deals" },
    ],
    content: `Drift Rush is a low-poly hypercasual action game built around speed, reflexes, and constant escalation. Players race through fast-paced levels, smashing obstacles and opponents as the challenge intensifies, designed as a quick, addictive arcade experience with strong replayability.

Built using Unity3D and C#, I designed and developed the game, shaping core mechanics, progression systems, and the overall gameplay feel. The project secured publishing deals with Voodoo and SayGames — two of the world's largest hypercasual mobile publishers known for scaling globally successful titles, validating the concept and gameplay direction early on.`,
    uiImages: ["/drift1.jpg", "/drift2.jpg", "/drift3.jpg", "/drift4.jpg"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
