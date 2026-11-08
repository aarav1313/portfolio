export interface Experience {
  slug: string;
  company: string;
  role: string;
  impact: string;
  logo: string;
  /** Dates, e.g. "Jan 2026 — Jun 2026". */
  period?: string;
  /** One-line description of the company itself. */
  blurb?: string;
  /** Accent colour token used on the timeline + detail page. */
  accent?: "flame" | "citrus" | "violet" | "mint";
  /** Set for monochrome logos that need inverting in dark mode. */
  invertLogoOnDark?: boolean;
  /** Longer description for the company detail page. Use \n\n for paragraphs. */
  content: string;
  /** Optional image paths to show below the description (e.g. campaign proof). */
  images?: string[];
}

export const experience: Experience[] = [
  {
    slug: "zamp",
    company: "Zamp",
    role: "AI Engineer",
    period: "Jul 2026 — Oct 2026",
    accent: "flame",
    blurb: "AI-native platform deploying AI employees for enterprise operations",
    invertLogoOnDark: true,
    impact:
      "Built and ran AI employees for global banks — scoping the use cases, shipping tailored demos on the Zamp platform, and owning a live deployment end to end.",
    logo: "/zamp.svg",
    content: `Zamp is an AI-native platform that deploys AI employees to automate enterprise operations workflows. I worked as an AI Engineer on the banking side of the business, sitting between the customer's operations reality and what the platform could actually automate.

Key Contributions

• Identified and scoped automation use cases for global banks including NatWest, Standard Chartered and HSBC, researching each team's operational workflow before deciding what an AI employee should own.

• Researched, designed and built tailored AI employee demos on the Zamp platform, translating messy real-world ops processes into agent workflows that a banking stakeholder could immediately recognise as their own.

• Owned a live AI employee in production for WIO, monitoring pipeline health daily and keeping the deployment reliable as the underlying data and edge cases shifted.

• Ran root cause analysis on breakages, tracing failures back through the pipeline, fixing the workflow, and feeding recurring patterns back into how the agent was configured.

• Co-led the account end to end, handling the technical relationship alongside the commercial one — demos, follow-ups, scoping conversations and iteration on what shipped next.

The role sharpened how I think about agents in production: a demo is a prompt problem, but a live AI employee is an operations problem — observability, failure modes, and trust with the team whose work it is touching.`,
  },
  {
    slug: "pocket-fm",
    company: "Pocket FM",
    role: "GenAI Intern",
    period: "Jan 2026 — Jun 2026",
    accent: "violet",
    blurb: "Audio-series platform · 130M+ listeners · 75B+ minutes streamed",
    impact:
      "Spearheaded generative AI integrations for content creation workflows, drastically reducing time-to-market for new audio series by standardizing synthetic generation tools.",
    logo: "/pocket.png",
    content: `At Pocket FM, I have worked on building AI-powered internal tools that improved how teams interact with large-scale story and user data. My role focuses on combining product thinking with hands-on development, turning operational pain points into scalable systems across content, AI, and workflow automation.

Key Contributions

• Built a character-driven RAG chatbot by structuring narrative data into retrieval-ready knowledge bases, enabling more contextual and immersive AI interactions.

• Assisted in prompt engineering and knowledge base development, improving response quality and ensuring consistent AI outputs across use cases.

• Developed the Scout dashboard using Next.js to highlight up and coming content, integrating a pipeline view that helped teams identify bottlenecks and reduced manual review time by 70%.

• Created an automated ticketing system from an internal backend dashboard that generated new tickets for negative app comments, categorized issues, and streamlined tracking.

• Integrated a Python-based Slack automation that sends a daily morning summary of user feedback — including categorized insights and a complete list of previous day's comments — improving visibility for product and ops teams.

This work involved collaborating closely with product, AI, and content stakeholders to ship tools that enhanced speed, clarity, and decision-making within a fast-moving storytelling ecosystem.`,
  },
  {
    slug: "zolve",
    company: "Zolve",
    role: "Product Intern",
    period: "May 2025 — Nov 2025",
    accent: "mint",
    blurb: "Cross-border neobank · $250M+ raised · US & Canada",
    impact:
      "Driven product initiatives to streamline international fintech onboarding. Improved conversion rates through optimized user flows and automated identity verification.",
    logo: "/zolve.png",
    content: `At Zolve, I worked on growth, payments reliability, and automation for a cross-border neobank serving immigrants in the US and Canada. My role focused on reducing friction in bill payments and building data-driven systems that improved user behavior insights and operational efficiency.

Key Contributions

• Drove lifecycle engagement through MoEngage, structuring targeted user communications, tracking campaign performance, and building dashboards to optimize messaging impact.

• Built a predictive model to forecast bill payment behavior using insights derived from voicebot conversations and user interaction data.

• Designed and implemented an end-to-end automated voicebot workflow, from outbound calling to structured data collection, analysis, and visualization using Python, Excel, Apps Script, Metabase, and SQL.

• Co-led development of an AI Voicebot for payment collections, outperforming 70% of manual collectors and reducing roll-forwards by 10%.

• Conducted root-cause analysis on ACH transaction failures, building dashboards that improved success rates and strengthened payment reliability.

• Analyzed funnel drop-offs with Mixpanel and Excel, helping drive a 30% increase in autopay adoption through cohort-based experimentation.

This work strengthened my approach to fintech product building, combining experimentation, automation, and analytics to create scalable systems that improve both user experience and operational workflows.`,
  },
  {
    slug: "swiggy",
    company: "Swiggy",
    role: "Product Intern",
    period: "Sep 2024 — Mar 2025",
    accent: "citrus",
    blurb: "India's food & grocery delivery platform · 100M+ users · 600+ cities",
    impact:
      "Analyzed consumer engagement metrics to refine the core delivery experience. Proposed feature enhancements that targeted a reduction in order drop-offs.",
    logo: "/swiggy.png",
    content: `At Swiggy, I worked on improving restaurant discovery and campaign execution by building scalable content systems and structured tagging frameworks. My role focused on making discovery more accurate and operationally efficient by aligning product thinking with content strategy and data.

Key Contributions

• Developed an automated tagging framework for 5,000+ restaurants, improving campaign accuracy and ensuring consistent discovery experiences across categories.

• Worked closely with product, content, and engineering teams to define tagging logic, streamline workflows, and ship discovery-focused features on time.

• Contributed to hyperlocal content strategy, identifying seasonal and trend-based restaurant collections to improve engagement and relevance.

• Helped structure restaurant metadata and discovery signals, enabling more targeted campaigns and scalable content operations.

This experience strengthened my ability to bridge product thinking with execution, translating messy real-world content systems into structured, scalable frameworks that improved both user experience and internal efficiency.`,
  },
  {
    slug: "yral",
    company: "Yral",
    role: "Product Marketing Intern",
    period: "Apr 2024 — May 2025",
    accent: "violet",
    blurb: "Web3 social-AI platform on ICP · $4.4M+ raised",
    impact:
      "Designed data pipelines and dashboards tracking critical creator metrics, enabling leadership to make informed decisions on platform monetization.",
    logo: "/yral.png",
    content: `At Yral, a Web3 social-AI platform built on the Internet Computer Protocol, I worked at the intersection of product, growth, and brand storytelling. My role focused on combining analytics with creative strategy, building campaigns, refining brand voice, and using experimentation to drive measurable engagement.

Key Contributions

• Designed and executed data-driven A/B experiments on notifications and user communications, improving click-through rates by 5% through structured testing and iteration.

• Created a marketing brand campaign centered around strong visual storytelling (BE YRAL) and a distinct creative identity, aligning product messaging with a more cohesive brand narrative. (Campaign proof showcased below.)

• Led analytics-driven improvements to the Twitter (X) growth strategy, refining brand voice, content direction, and posting patterns to increase engagement and overall account growth.

• Analyzed performance data across platforms and CEX ecosystems to identify growth levers and inform product marketing decisions.

• Built dashboards and reporting workflows to translate complex user data into clear insights for product and growth teams.

This role strengthened my approach to product marketing — balancing storytelling, experimentation, and analytics to build brand experiences that feel both creative and measurable.`,
    images: ["/pfl1.jpg", "/pfl2.jpg", "/pfl3.jpg", "/pfl4.jpg", "/pfl5.jpg", "/pfl6.jpg", "/pfl7.jpg"],
  },
];

export function getExperienceBySlug(slug: string): Experience | undefined {
  return experience.find((e) => e.slug === slug);
}

export function getAllExperienceSlugs(): string[] {
  return experience.map((e) => e.slug);
}
