export interface Project {
  slug: string;
  title: string;
  outcome: string;
  tags: string[];
  image?: string;
  /** Optional object-position for the card image (e.g. "center 65%" to show more of the bottom). */
  imagePosition?: string;
  /** Optional label shown beside the title (e.g. "Building..."). */
  status?: string;
  /** Longer description for the project detail page. Use \n for paragraphs. */
  content: string;
  /** Paths to UI/screenshot images for the detail page (in public folder). */
  uiImages: string[];
  /** Optional titles for each UI image (same order as uiImages). */
  uiImageTitles?: string[];
}

export const projects: Project[] = [
  {
    slug: "quizz",
    title: "Qu!zz",
    status: "Building...",
    outcome:
      "Building a real-time multiplayer trivia app inspired by QuizUp, focused on competitive gameplay and social interaction.",
    tags: ["Multiplayer", "Social", "Trivia"],
    image: "/Quizz%20logo.png",
    content: `Qu!zz is a real-time multiplayer trivia app currently in development, built for fast, competitive quiz battles between friends and strangers. Inspired by the social energy of QuizUp, it focuses on live matchmaking, leaderboards, and engaging social mechanics.

    The app is being built from the ground up with multiple categories, power-ups, and progression systems to drive replayability. I’m leading product and design end-to-end while working across the stack to take the MVP from concept toward launch.`,
    uiImages: ["/quizz1.png", "/quizz2.png", "/quizz3.png", "/quizz4.png"],
    uiImageTitles: ["Home screen", "Topic screen", "Profile screen", "Gameplay screen"],
  },
  {
    slug: "shelfie",
    title: "Shelfie!",
    outcome:
      "Designed and built a personalized digital bookshelf experience centered around customization, identity, and visual storytelling.",
    tags: ["Aesthetic", "Personalization", "Sharing"],
    image: "/shelfie%20logo.png",
    content: `Shelfie! is a cozy, aesthetic digital bookshelf app that lets readers create personalized spaces for their book collections. Designed with customization and visual expression at its core, the app allows users to organize books, style their shelves, and showcase their reading identity in a clean, Instagrammable way.

Built end-to-end from concept to launch, Shelfie! focuses on thoughtful UX, modular layouts, and a calming, design-forward experience for modern readers.`,
    uiImages: ["/Shelfie1.jpg", "/Shelfie2.jpg", "/Shelfie3.jpg", "/Shelfie4.jpg"],
    uiImageTitles: ["Home (night)", "Home (day)", "Shop", "Add Books"],
  },
  {
    slug: "wally-ai",
    title: "Wally AI",
    outcome:
      "Built an AI-powered budgeting experience focused on reducing friction and improving everyday financial awareness.",
    tags: ["Analytics", "Budgeting", "Chatbot"],
    image: "/wally%20logo.png",
    content: `Wally AI is a personal budgeting app I built to solve a long-standing pain point in my own financial tracking - the friction of manual expense management and lack of meaningful insights. Designed primarily for personal use, the app focuses on simplicity, automation, and clarity, turning raw spending data into actionable recommendations through an AI-powered assistant.

I built it end-to-end from concept to MVP, shaping the product experience, designing the interface, and developing the core functionality to create a smarter, more intuitive way to manage everyday finances.`,
    uiImages: ["/wally1.jpg", "/wally2.png", "/wally3.jpg"],
    uiImageTitles: ["Home", "Insights", "Chat"],
  },
  {
    slug: "drift-rush",
    title: "Drift Rush",
    imagePosition: "center 75%",
    outcome:
      "Built Drift Rush, a fast-paced hypercasual reflex game where players smash through obstacles and opponents as the challenge ramps up level by level.",
    tags: ["Unity", "Hypercasual", "Game Dev", "C#"],
    image: "/drift%20logo.png",
    content: `Drift Rush is a low-poly hypercasual action game built around speed, reflexes, and constant escalation. Players race through fast-paced levels, smashing obstacles and opponents as the challenge intensifies, designed as a quick, addictive arcade experience with strong replayability.

Built using Unity3D and C#, I designed and developed the game, shaping core mechanics, progression systems, and the overall gameplay feel. The project secured publishing deals with Voodoo and SayGames - two of the world's largest hypercasual mobile publishers known for scaling globally successful titles, validating the concept and gameplay direction early on.`,
    uiImages: ["/drift1.jpg", "/drift2.jpg", "/drift3.jpg", "/drift4.jpg"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
