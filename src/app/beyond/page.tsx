import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Marquee } from "@/components/ui/Marquee";

type Activity = {
  id: string;
  title: string;
  kicker: string;
  tint: string;
  image?: string;
  /** object-position for the tile image, e.g. "center 78%". */
  imagePosition?: string;
  /** Fallback tile content when there's no photo yet. */
  glyph?: string;
  content: string;
  link?: string;
  linkLabel?: string;
};

const activities: Activity[] = [
  {
    id: "boxing",
    title: "Boxing",
    kicker: "Gloves on",
    tint: "var(--flame)",
    image: "/boxing.png",
    content: `I got into boxing for the adrenaline (after I watched Creed & Rocky) and stayed for the mindset. There's something addictive about gloves on, music loud, and just moving without overthinking. Some days you feel unstoppable, some days you get humbled. Also, nothing clears your head faster than getting punched a little. I got a chance to recently fight in an amateur league, which is where the photo is from.`,
  },
  {
    id: "sports",
    title: "Basketball & Football",
    kicker: "Still playing",
    tint: "var(--citrus)",
    image: "/sports.webp",
    imagePosition: "center 78%",
    content: `I played basketball at state level, and I never really stopped. These days it's weekly runs with friends — basketball one evening, football the next, and the kind of trash talk that only works if you've known each other long enough.

Lately we've started pointing a camera at it. We're building a small football content thing on the side: pickup games, skill bits, the arguments over whether it crossed the line. Half of it is an excuse to keep playing, half of it is genuinely fun to make — and it scratches exactly the same itch as shipping a product, just with more grass stains.`,
  },
  {
    id: "music",
    title: "Music",
    kicker: "GarageBand nerd",
    tint: "var(--violet)",
    image: "/music.jpg",
    content: `GarageBand is my DAW and I've made peace with the snobbery that invites. Most weeks there's a session open on my laptop — a loop I'm layering, a terrible first take of a vocal, a drum pattern I've nudged by 12ms forty times because it "felt early". I have a small pile of samples finished and a much larger pile that will never see daylight, which I think is the correct ratio.

The genuinely nerdy part: I score movie scenes for fun. Mute the original audio, take a sequence I love, and try to rebuild the tension from nothing — where the strings come in, how long you can hold silence before the room gets uncomfortable, whether the cue should land on the cut or a beat after it. You learn more about pacing from scoring two minutes of someone else's film than from writing ten of your own songs.

Away from the screen it's keys, guitar and ukulele, badly and happily. My room is full of half-learned riffs and that's exactly how I like it.`,
  },
  {
    id: "movies",
    title: "Movies",
    kicker: "Letterboxd resident",
    tint: "var(--mint)",
    image: "/movies.jpg",
    link: "https://letterboxd.com/aarav13/",
    linkLabel: "My movie diary lives here",
    content: `I watch a lot of films and log almost everything on Letterboxd. I like having a list of what I've seen and what I thought, and sometimes the short reviews are more fun to write than the watching. It's my low-stakes way of being a bit of a nerd about something. I took this photo on my Sinners rewatch, my favourite movie of 2025. If you don't know where to start, take this as your unsolicited movie recommendation.`,
  },
  {
    id: "solar",
    title: "Solar Decathlon",
    kicker: "12 months, one cooling system",
    tint: "var(--flame)",
    image: "/Solar.jpg",
    content: `A nationwide competition, 12 months, ₹1.5 lakh in rewards and unforgettable memories. Between prototypes, last-minute fixes, and too many late-night conversations, I got to lead a team of brilliant people as we built a completely new cooling system from scratch. It wasn't always smooth, but that mix of chaos, teamwork, and tiny breakthroughs is exactly what made it special.`,
  },
];

export default function BeyondPage() {
  return (
    <>
      <Section className="pt-32 pb-10 lg:pb-36">
        <Container>
          <Link
            href="/"
            className="group mb-14 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to home
          </Link>

          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="min-w-0">
              <p className="label mb-5">Off the clock</p>
              <h1 className="font-display text-[2.75rem] font-bold leading-[0.95] tracking-[-0.03em] text-foreground sm:text-6xl md:text-7xl">
                Beyond
                <br />
                <span className="font-editorial italic font-normal text-muted-foreground">
                  the work.
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                A few things I care about when I&rsquo;m not shipping product. Most of them
                involve getting worse at something in public before getting better at it.
              </p>
            </div>

            <figure className="w-full">
              {/* On lg the caption is taken out of flow so the photo itself —
                  not the photo-plus-caption block — centres against the text. */}
              <div className="relative mx-auto w-full max-w-[17rem]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-border shadow-[0_30px_70px_-38px_rgba(0,0,0,0.75)]">
                  <Image
                    src="/cosplay.webp"
                    alt="Aarav in a homemade Deadpool costume beside a friend dressed as the Riddler"
                    fill
                    priority
                    sizes="272px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-5 text-center lg:absolute lg:inset-x-0 lg:top-full">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-flame">
                    Exhibit A
                  </span>
                  <span className="mt-2 block font-editorial text-xl italic leading-snug text-foreground/80 md:text-[1.4rem]">
                    A mildly successful Deadpool cosplay.
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </Container>
      </Section>

      <div className="relative z-10 my-6 rotate-[0.9deg] border-y border-border bg-muted/60 py-2.5">
        <Marquee
          duration={38}
          reverse
          items={["BOXING", "BASKETBALL", "FOOTBALL", "GARAGEBAND", "FILM SCORING", "LETTERBOXD", "PROTOTYPES"]}
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
        />
      </div>

      <Section className="pt-10 pb-24">
        <Container>
          <div className="space-y-20 md:space-y-28">
            {activities.map((activity, i) => (
              <article
                key={activity.id}
                id={activity.id}
                className={`group flex scroll-mt-28 flex-col gap-8 md:gap-14 ${
                  i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                {/* media */}
                <div className="relative w-full shrink-0 md:w-[42%]">
                  <div
                    aria-hidden
                    className="absolute -inset-3 rounded-[2rem] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-30"
                    style={{ background: activity.tint }}
                  />
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] border border-border transition-transform duration-700 group-hover:-translate-y-1.5 ${
                      i % 2 === 1 ? "md:rotate-[1.2deg]" : "md:-rotate-[1.2deg]"
                    }`}
                    style={{
                      background: `color-mix(in srgb, ${activity.tint} 10%, var(--muted))`,
                    }}
                  >
                    {activity.image ? (
                      <Image
                        src={activity.image}
                        alt={activity.title}
                        fill
                        className="object-cover transition-transform duration-[900ms] group-hover:scale-105"
                        style={
                          activity.imagePosition
                            ? { objectPosition: activity.imagePosition }
                            : undefined
                        }
                        sizes="(max-width: 768px) 100vw, 42vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                        <div aria-hidden className="absolute inset-0 bg-dots opacity-70" />
                        <span className="relative text-5xl md:text-6xl">{activity.glyph}</span>
                        <span
                          className="relative font-mono text-[10px] uppercase tracking-[0.25em]"
                          style={{ color: activity.tint }}
                        >
                          photos coming soon
                        </span>
                      </div>
                    )}
                  </div>

                  <span
                    aria-hidden
                    className="absolute -top-3 left-5 rounded-full border border-border bg-background px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    {String(i + 1).padStart(2, "0")} — {activity.kicker}
                  </span>
                </div>

                {/* copy */}
                <div className="min-w-0 flex-1 md:pt-4">
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                    {activity.title}
                  </h2>

                  <span
                    aria-hidden
                    className="mt-5 block h-[3px] w-14 rounded-full"
                    style={{ background: activity.tint }}
                  />

                  <div className="mt-7 space-y-4">
                    {activity.content
                      .trim()
                      .split("\n\n")
                      .map((para, p) => (
                        <p key={p} className="leading-relaxed text-muted-foreground">
                          {para}
                        </p>
                      ))}
                  </div>

                  {activity.link && (
                    <a
                      href={activity.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-sweep"
                    >
                      {activity.linkLabel}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-24 rounded-[2rem] border border-border bg-card p-9 text-center md:p-14">
            <p className="label mb-4">That&rsquo;s the lot</p>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-4xl">
              Want the version with
              <span className="font-editorial italic text-muted-foreground"> deadlines?</span>
            </h3>
            <Link
              href="/#work"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-7 text-[15px] font-medium text-background transition-transform duration-300 hover:scale-[1.03]"
            >
              Back to the work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
