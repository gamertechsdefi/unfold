import type { Icon } from "@phosphor-icons/react";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BrainIcon,
  PhoneCallIcon,
  PlayIcon,
  SealQuestionIcon,
  ShuffleIcon,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import { NextChapter } from "@/components/next-chapter";
import { WordReveal } from "@/components/word-reveal";
import { X_URL } from "@/lib/socials";

export const metadata: Metadata = {
  title: "Plot Twist | An Unfold Original",
  description:
    "Everybody has a story. An unpredictable entertainment and conversation show where interesting people, unexpected questions and hilarious moments come together.",
};

// A trimmed, web-sized export of /images/plot-twist-logo.png (white artwork).
const LOGO = {
  src: "/images/plot-twist-logo-web.png",
  width: 2400,
  height: 660,
};

// YouTube video IDs (the part after "watch?v="), newest first. Until there
// are any, the episodes section shows "coming soon" tiles.
const EPISODES: { id: string; title: string }[] = [];

// The show's YouTube channel or playlist. "View all episodes" appears once set.
const CHANNEL_URL: string | null = null;

// Where "Be our next guest" leads. Swap for a form or email when there is one.
const GUEST_URL = X_URL;

const LABEL = "mb-6 border-b pb-3 font-mono text-xs uppercase";
const HEADLINE =
  "text-[11vw] leading-[1.02] font-extrabold tracking-tight text-balance md:text-[7.4vw]";
const BUTTON =
  "group inline-flex items-center gap-3 px-6 py-4 font-mono text-sm uppercase transition-colors";
const OUTSIDE = { target: "_blank", rel: "noopener noreferrer" };

type Segment = {
  title: string;
  line: string;
  icon: Icon;
  className: string;
  tilt: string;
};

// Dealt like cards from a deck: each one sits a little askew until hovered.
const SEGMENTS: Segment[] = [
  {
    title: "Random Chaos",
    line: "Questions that spark unexpected opinions.",
    icon: ShuffleIcon,
    className: "bg-twist text-ink",
    tilt: "md:-rotate-2",
  },
  {
    title: "General Knowledge",
    line: "How much do you really know?",
    icon: BrainIcon,
    className: "bg-paper text-ink",
    tilt: "md:rotate-1",
  },
  {
    title: "Nobody Told Me!",
    line: "Put your expertise to the test.",
    icon: SealQuestionIcon,
    className: "bg-kraft text-ink",
    tilt: "md:rotate-2",
  },
  {
    title: "Plot Twist Call",
    line: "An anonymous caller. A ticking clock. One correct answer.",
    icon: PhoneCallIcon,
    className: "bg-ink text-paper ring-1 ring-twist ring-inset",
    tilt: "md:-rotate-1",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function PlotTwistPage() {
  return (
    <main>
      {/* 1. Hero */}
      <section className="flex min-h-svh flex-col justify-end bg-ink px-4 pt-20 pb-6 md:px-6 md:pb-8">
        <p className={`${LABEL} border-paper/40`}>
          <span className="mr-3 text-twist">●</span>An Unfold Original
        </p>
        <h1 className="focus-in" style={{ "--i": 0 } as React.CSSProperties}>
          <Image
            src={LOGO.src}
            width={LOGO.width}
            height={LOGO.height}
            alt="Plot Twist"
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full"
          />
        </h1>
        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-2 md:items-end md:gap-6">
          <p className="text-3xl leading-[1.05] font-extrabold tracking-tight md:text-[min(3.4vw,6svh)]">
            Everybody has a story.{" "}
            <span className="text-twist">We’re here to get the gist.</span>
          </p>
          <div>
            <p className="max-w-[44ch] text-lg leading-snug font-medium md:text-xl">
              An unpredictable entertainment and conversation show where
              interesting people, unexpected questions and hilarious moments
              come together.
            </p>
            <a
              href="#episodes"
              className={`${BUTTON} mt-6 bg-twist text-ink hover:bg-paper`}
            >
              Watch episodes
              <ArrowDownIcon
                aria-hidden="true"
                size={18}
                className="transition-transform duration-500 group-hover:translate-y-1"
              />
            </a>
          </div>
        </div>
      </section>

      {/* 2. About the show */}
      <section className="relative z-10 bg-paper px-4 py-24 text-ink md:px-6 md:py-40">
        <p className={`${LABEL} border-ink/40`}>About the Show</p>
        <h2 className={HEADLINE}>
          Not your usual{" "}
          <span className="bg-twist px-[0.12em]">interview.</span>
        </h2>
        <WordReveal className="mt-12 max-w-[30ch] text-[7vw] leading-[1.08] font-bold tracking-tight md:mt-20 md:ml-[33vw] md:text-[3.4vw]">
          We bring interesting personalities into one room, ask questions nobody
          sees coming and let the gist unfold.
        </WordReveal>
        <p className="mt-10 max-w-[36ch] text-xl leading-snug font-medium md:mt-14 md:ml-[33vw] md:text-2xl">
          From random opinions to unexpected challenges, there’s always a plot
          twist.
        </p>
      </section>

      {/* 3. The show segments */}
      <section className="relative z-10 overflow-hidden bg-ink px-4 py-24 md:px-6 md:py-40">
        <p className={`${LABEL} border-paper/40`}>The Segments</p>
        <h2 className={HEADLINE}>
          Four segments.{" "}
          <span className="text-twist">Endless possibilities.</span>
        </h2>
        <ol className="mt-14 grid gap-4 md:mt-24 md:grid-cols-2 md:gap-8">
          {SEGMENTS.map(
            ({ title, line, icon: SegmentIcon, className, tilt }, i) => (
              <li
                key={title}
                className={`flex aspect-[4/3] flex-col justify-between p-5 transition-transform duration-500 ease-out hover:rotate-0 hover:-translate-y-2 md:p-8 ${className} ${tilt}`}
              >
                <span className="flex items-start justify-between font-mono text-xs uppercase">
                  {pad(i + 1)}
                  <SegmentIcon
                    aria-hidden="true"
                    weight="fill"
                    className={`size-16 md:size-[7vw] ${
                      SegmentIcon === PhoneCallIcon
                        ? "phone-ring text-twist"
                        : ""
                    }`}
                  />
                </span>
                <div>
                  <h3 className="text-[9vw] leading-none font-extrabold tracking-tight text-balance md:text-[3.6vw]">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-[30ch] text-lg leading-snug font-medium md:text-xl">
                    {line}
                  </p>
                </div>
              </li>
            ),
          )}
        </ol>
      </section>

      {/* 4. Watch the episodes */}
      <section
        id="episodes"
        className="relative z-10 scroll-mt-16 bg-paper px-4 py-24 text-ink md:px-6 md:py-40"
      >
        <p className={`${LABEL} border-ink/40`}>Episodes</p>
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 className={HEADLINE}>The gist doesn’t end here.</h2>
            <p className="mt-6 max-w-[40ch] text-xl leading-snug font-medium md:text-2xl">
              Catch the conversations, reactions and unexpected moments.
            </p>
          </div>
          {CHANNEL_URL && (
            <a
              href={CHANNEL_URL}
              {...OUTSIDE}
              className={`${BUTTON} justify-self-start bg-ink text-paper hover:bg-twist hover:text-ink`}
            >
              View all episodes
              <ArrowUpRightIcon
                aria-hidden="true"
                size={18}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </a>
          )}
        </div>

        <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-6">
          {EPISODES.length > 0
            ? EPISODES.map((episode, i) => (
                <li
                  key={episode.id}
                  className={i === 0 ? "md:col-span-3" : undefined}
                >
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${episode.id}`}
                    title={episode.title}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="aspect-video w-full bg-ink"
                  />
                  <p className="mt-3 font-mono text-xs uppercase">
                    {episode.title}
                  </p>
                </li>
              ))
            : [1, 2, 3].map((n) => (
                <li key={n} className={n === 1 ? "md:col-span-3" : undefined}>
                  <div className="flex aspect-video w-full flex-col justify-between bg-ink p-4 text-paper md:p-6">
                    <span className="font-mono text-xs uppercase">
                      Episode {pad(n)}
                    </span>
                    <span className="flex items-end justify-between gap-4">
                      <span
                        className={`font-extrabold tracking-tight ${
                          n === 1 ? "text-[8vw] md:text-[5vw]" : "text-3xl"
                        }`}
                      >
                        Coming soon<span className="text-twist">.</span>
                      </span>
                      <PlayIcon
                        aria-hidden="true"
                        weight="fill"
                        className="size-10 shrink-0 text-twist md:size-14"
                      />
                    </span>
                  </div>
                </li>
              ))}
        </ul>
      </section>

      {/* 5. Be a guest */}
      <section className="relative z-10 flex min-h-[80svh] flex-col justify-center bg-ink px-4 py-24 md:px-6">
        <p
          className={`${LABEL} flex items-center justify-between border-paper/40`}
        >
          Be a Guest
          <PhoneCallIcon
            aria-hidden="true"
            weight="fill"
            size={28}
            className="phone-ring text-twist"
          />
        </p>
        <h2 className="max-w-[16ch] text-[12vw] leading-[0.98] font-extrabold tracking-tight text-balance md:text-[7.8vw]">
          Think you can handle the{" "}
          <span className="text-twist">questions?</span>
        </h2>
        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:items-end">
          <p className="max-w-[36ch] text-xl leading-snug font-medium md:text-2xl">
            We’re always looking for interesting personalities with stories
            worth hearing.
          </p>
          <a
            href={GUEST_URL}
            {...OUTSIDE}
            className={`${BUTTON} justify-self-start bg-twist text-ink hover:bg-paper md:justify-self-end`}
          >
            Be our next guest
            <ArrowRightIcon
              aria-hidden="true"
              size={18}
              className="transition-transform duration-500 group-hover:translate-x-1"
            />
          </a>
        </div>
      </section>

      <NextChapter
        href="/be-part-of-it"
        title="Be Part of It"
        line="There’s always more to discover."
      />
    </main>
  );
}
