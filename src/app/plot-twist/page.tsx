import { PhoneCallIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import { FoldRows } from "@/components/fold-rows";
import { NextChapter } from "@/components/next-chapter";
import { Prompter } from "@/components/prompter";
import { WordReveal } from "@/components/word-reveal";

export const metadata: Metadata = {
  title: "Plot Twist | An Unfold Original",
  description:
    "An interactive personality and entertainment show. Some questions deserve answers. Others deserve consequences.",
};

// A trimmed, web-sized export of /images/plot-twist-logo.png (white artwork).
const LOGO = {
  src: "/images/plot-twist-logo-web.png",
  width: 2400,
  height: 660,
};

const STATEMENT =
  "text-[9.5vw] leading-[1.02] font-extrabold tracking-tight md:text-[6.2vw]";
const LABEL = "mb-6 border-b pb-3 font-mono text-xs uppercase";

const SEGMENTS = [
  {
    title: "The Arrival",
    text: [
      "Each episode opens with the guest introducing themselves: what they do, and a glimpse of who they are outside work.",
    ],
  },
  {
    title: "Let’s Get the Gist",
    text: [
      "The guest picks from a deck of questions prepared just for them, inspired by their interests, opinions, experiences and what they’ve shared online.",
      "Some are funny, some personal, some unexpected, and some revealing.",
    ],
  },
  {
    title: "The Telephone",
    text: [
      "At some point, the studio telephone rings. On the line is The Operator, a mysterious anonymous caller with a question the guest may or may not be ready for.",
      "Get it right and they escape the consequence. Get it wrong and a challenge awaits.",
    ],
  },
  {
    title: "Commercial Break",
    text: ["A short pause for a sponsored message or an Unfold announcement."],
  },
  {
    title: "The Last Gist",
    text: [
      "One final question, and the guest’s closing thoughts, before the episode wraps.",
    ],
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function PlotTwistPage() {
  return (
    <main>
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
        <p className="mt-10 grid gap-2 text-2xl leading-[1.1] font-medium tracking-tight md:mt-14 md:grid-cols-2 md:gap-6 md:text-[min(2.6vw,5svh)]">
          <span>Some questions deserve answers.</span>
          <span className="text-twist">Others deserve consequences.</span>
        </p>
      </section>

      <section className="relative z-10 bg-paper px-4 py-24 text-ink md:px-6 md:py-40">
        <WordReveal className={STATEMENT}>
          Plot Twist is an interactive personality and entertainment show that
          gets to know its guests beyond their professional identity.
        </WordReveal>
        <p className="mt-14 max-w-[42ch] text-xl leading-snug font-medium md:mt-24 md:ml-[50vw] md:text-2xl">
          Each episode sets out to discover the person behind the profile: their
          interests, experiences, opinions, funny moments, unexpected stories
          and everything in between.
        </p>
      </section>

      <section className="relative z-10 bg-ink px-4 py-24 md:px-6 md:py-40">
        <p className="mb-16 max-w-[34ch] text-2xl leading-[1.12] font-medium tracking-tight md:mb-24 md:text-[2.6vw]">
          Hosted by <span className="text-twist">Lunchman</span>, each episode
          combines personalised questions, spontaneous conversations, a
          mysterious telephone call and a few entertaining challenges.
        </p>
        <FoldRows
          rows={[
            "It isn’t a traditional interview.",
            "It’s an experience,",
            "and every guest is part of the plot.",
          ]}
        />
      </section>

      <section className="relative z-10 bg-twist px-4 py-20 text-ink md:px-6 md:py-32">
        <p className={`${LABEL} border-ink/40 md:mb-12`}>The Format</p>
        <h2 className="text-[11vw] leading-[1.02] font-extrabold tracking-tight text-balance md:text-[7.4vw]">
          One episode. Five segments. No script.
        </h2>
        <ol className="mt-12 md:mt-20">
          {SEGMENTS.map((segment, i) => (
            <li
              key={segment.title}
              className="grid gap-3 border-t border-ink/30 py-6 md:grid-cols-2 md:gap-6 md:py-8"
            >
              <h3 className="text-[8.6vw] leading-[1.04] font-extrabold tracking-tight text-balance md:text-[3.1vw]">
                <span className="mb-2 block font-mono text-xs font-normal tracking-normal">
                  {pad(i + 1)}
                </span>
                {segment.title}
              </h3>
              <div className="space-y-3 text-lg leading-snug font-medium md:self-end md:text-[1.6vw]">
                {segment.text.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="relative z-10 bg-ink px-4 pt-20 md:px-6 md:pt-32">
        <p
          className={`${LABEL} flex items-center justify-between border-paper/40`}
        >
          One Last Thing…
          <PhoneCallIcon
            aria-hidden="true"
            weight="fill"
            size={28}
            className="phone-ring text-twist"
          />
        </p>
        <Prompter
          lines={[
            "There’s a telephone in the studio.",
            "It might ring. It might not.",
            "And if it does, the guest had better think carefully before answering.",
          ]}
        />
      </section>

      <section className="relative z-10 flex min-h-[80svh] flex-col justify-center bg-ink px-4 py-16 md:px-6">
        <Image
          src={LOGO.src}
          width={LOGO.width}
          height={LOGO.height}
          alt="Plot Twist"
          sizes="(min-width: 768px) 60vw, 100vw"
          className="h-auto w-full md:w-3/5"
        />
        <p className="mt-10 max-w-[30ch] text-[8.6vw] leading-[1.06] font-extrabold tracking-tight text-balance md:text-[4vw]">
          Some questions deserve answers.{" "}
          <span className="text-twist">Others deserve consequences.</span>
        </p>
        <p className="mt-10 font-mono text-xs uppercase">An Unfold Original.</p>
      </section>

      <NextChapter
        href="/be-part-of-it"
        title="Be Part of It"
        line="There’s always more to discover."
      />
    </main>
  );
}
