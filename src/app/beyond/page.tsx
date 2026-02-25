import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const activities = [
  {
    id: "boxing",
    title: "Boxing",
    image: "/boxing.png",
    content: `I got into boxing for the adrenaline (after I watched Creed & Rocky) and stayed for the mindset. There's something addictive about gloves on, music loud, and just moving without overthinking. Some days you feel unstoppable, some days you get humbled. Also, nothing clears your head faster than getting punched a little. I got a chance to recently fight in an amateur league, which is where the photo is from.`,
  },
  {
    id: "solar",
    title: "Solar Decathlon",
    image: "/Solar.jpg",
    content: `A nationwide competition, 12 months, ₹1.5 lakh in rewards and unforgettable memories. Between prototypes, last-minute fixes, and too many late-night conversations, I got to lead a team of brilliant people as we built a completely new cooling system from scratch. It wasn't always smooth, but that mix of chaos, teamwork, and tiny breakthroughs is exactly what made it special.`,
  },
  {
    id: "music",
    title: "Music",
    image: "/music.jpg",
    content: `I mess around on keys, guitar, ukulele and sometimes sing along when no one’s listening. Nothing serious — no gigs, no pressure. It's just for me: learning a song, playing badly, and enjoying it. My room is full of half-learned riffs and that's exactly how I like it.`,
  },
  {
    id: "movies",
    title: "Movies",
    image: "/movies.jpg",
    link: "https://letterboxd.com/aarav13/",
    linkLabel: "My movie diary lives here →",
    content: `I watch a lot of films and log almost everything on Letterboxd. I like having a list of what I've seen and what I thought, and sometimes the short reviews are more fun to write than the watching. It's my low-stakes way of being a bit of a nerd about something. I took this photo on my Sinners rewatch, my favourite movie of 2025. If you don’t know where to start, take this as your unsolicited movie recommendation.`,
  },
];

export default function BeyondPage() {
  return (
    <Section className="pt-28 pb-16">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-12"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="max-w-2xl mb-16">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl text-foreground mb-6">
            Beyond the work
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            A few things I care about when I'm not shipping product.
          </p>
        </div>

        <div className="space-y-16 md:space-y-20">
          {activities.map((activity) => (
            <article
              key={activity.id}
              className="flex flex-col md:flex-row gap-8 md:gap-12 md:items-center"
            >
              <div className="relative w-full md:w-2/5 aspect-[4/3] overflow-hidden rounded-xl bg-muted/30 shrink-0">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-semibold text-foreground mb-4">{activity.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{activity.content}</p>
                {"link" in activity && activity.link && (
                  <a
                    href={activity.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
                  >
                    {activity.linkLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
