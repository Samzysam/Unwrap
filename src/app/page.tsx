import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";

/** Sets the per-element animation delay consumed by the `uw-*` CSS rules. */
const delay = (ms: number): CSSProperties =>
  ({ "--uw-delay": `${ms}ms` }) as CSSProperties;

function StarMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2l2.9 6.9 7.5.6-5.7 4.9 1.7 7.3L12 17.8 5.6 21.7l1.7-7.3L1.6 9.5l7.5-.6L12 2z" />
    </svg>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z" />
      <path d="M13.5 6.5l4 4" />
    </svg>
  );
}

function OpenCardIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 6.5L4 4v13l8 2.5 8-2.5V4l-8 2.5z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1.2 1.2" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1.2-1.2" />
    </svg>
  );
}

const STEPS: ReadonlyArray<{
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
}> = [
  {
    number: "01",
    title: "Write something personal",
    description:
      "A name, a greeting, and a few words that only you could say.",
    icon: <PencilIcon />,
  },
  {
    number: "02",
    title: "Choose a card",
    description:
      "Start with the Classic Pop-up Card, a paper-crafted surprise that opens in the browser.",
    icon: <OpenCardIcon />,
  },
  {
    number: "03",
    title: "Share one unique link",
    description:
      "Send a single link. They tap to open it, and the surprise is theirs.",
    icon: <LinkIcon />,
  },
];

/**
 * Decorative, non-interactive miniature of the Classic Pop-up Card for the
 * hero. On hover-capable devices the cover peeks open via CSS only, which
 * keeps the landing page free of client-side JavaScript.
 */
function HeroCard() {
  return (
    <Link
      href="/preview"
      aria-label="Open a sample Classic Pop-up Card"
      className="uw-hero-card group relative isolate block w-full max-w-[280px] rounded-3xl outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-crimson sm:max-w-[320px] lg:max-w-[350px]"
    >
      {/* Soft warm glow behind the card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-[radial-gradient(58%_58%_at_50%_46%,rgba(242,199,68,0.22),transparent_72%)]"
      />

      {/* A few restrained floating sparks around the card */}
      <span
        aria-hidden="true"
        className="uw-float absolute -left-1 top-8 h-2 w-2 rounded-full bg-gold/80 shadow-[0_0_12px_3px_rgba(242,199,68,0.45)] sm:-left-5"
        style={{ "--uw-duration": "6.5s" } as CSSProperties}
      />
      <span
        aria-hidden="true"
        className="uw-float absolute -right-2 top-[36%] h-1.5 w-1.5 rounded-full bg-gold/60 sm:-right-6"
        style={
          { "--uw-duration": "8s", "--uw-delay": "1.2s" } as CSSProperties
        }
      />
      <span
        aria-hidden="true"
        className="uw-float absolute -right-1 bottom-[22%] h-2.5 w-2.5 rounded-full bg-white/80 shadow-[0_0_14px_4px_rgba(255,255,255,0.35)] sm:-right-4"
        style={
          { "--uw-duration": "7.5s", "--uw-delay": "0.6s" } as CSSProperties
        }
      />

      <span
        aria-hidden="true"
        className="uw-hero-scene relative z-10 mx-auto block aspect-[3/4] w-full"
      >
        <span className="uw-hero-frame relative block h-full w-full">
          {/* Right-hand interior panel: paper-cut pop-up tree + message */}
          <span className="absolute inset-0 block overflow-hidden rounded-2xl bg-paper shadow-[0_24px_50px_-22px_rgba(11,16,38,0.55)] ring-1 ring-ink/10">
            <span className="absolute inset-x-0 top-0 block h-1/2 bg-gradient-to-b from-[#e6f2ea] to-paper" />

            <span className="absolute left-1/2 top-[11%] block h-[42%] w-[54%] -translate-x-1/2">
              <span className="absolute inset-x-[20%] bottom-0 block h-[12%] rounded-[2px] bg-[#8a5a3b] shadow-[0_3px_6px_rgba(0,0,0,0.2)]" />
              {[0, 1, 2].map((layer) => (
                <span
                  key={layer}
                  className="absolute left-1/2 block bg-forest"
                  style={{
                    bottom: `${10 + layer * 23}%`,
                    width: `${92 - layer * 23}%`,
                    height: "42%",
                    clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                    boxShadow: "0 6px 10px -4px rgba(0,0,0,0.3)",
                    transform: `translate(-50%, 0) translateZ(${layer * 4}px)`,
                  }}
                />
              ))}
              <span className="absolute left-1/2 top-[-7%] block h-[11%] w-[11%] -translate-x-1/2 rounded-full bg-gold shadow-[0_0_12px_3px_rgba(242,199,68,0.65)]" />
            </span>

            <span className="absolute inset-x-0 bottom-0 flex h-[40%] flex-col items-center justify-end gap-1 px-4 pb-5 text-center">
              <span className="font-display text-[15px] font-semibold text-crimson-deep">
                Merry Christmas
              </span>
              <span className="text-[11px] leading-relaxed text-neutral-600">
                A little surprise, made just for you.
              </span>
            </span>
          </span>

          {/* Left-hand cover: peeks open on hover */}
          <span className="uw-hero-cover absolute inset-y-0 left-0 z-10 block w-1/2 overflow-hidden rounded-l-2xl bg-gradient-to-br from-[#c22a37] via-crimson to-crimson-deep shadow-[0_22px_44px_-18px_rgba(0,0,0,0.6)]">
            <span className="flex h-full flex-col items-center justify-center gap-3 px-3 text-center">
              <StarMark className="h-11 w-11 text-gold drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)] sm:h-14 sm:w-14" />
              <span className="font-display text-sm font-semibold leading-snug text-white sm:text-base">
                Merry
                <br />
                Christmas
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                Tap to open
              </span>
            </span>
            {/* Spine and edge highlights sell the paper thickness */}
            <span className="absolute inset-y-0 right-0 block w-2 bg-black/25" />
            <span className="absolute inset-y-0 left-0 block w-px bg-white/15" />
          </span>
        </span>
      </span>

      <span
        aria-hidden="true"
        className="mt-5 flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft"
      >
        Classic Pop-up Card
        <ArrowRight className="uw-card-arrow h-3.5 w-3.5 text-crimson" />
      </span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-x-clip">
      {/* Warm, restrained backdrop */}
      <div
        aria-hidden="true"
        className="uw-backdrop pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="uw-dots pointer-events-none absolute inset-0 -z-10 opacity-50"
      />

      <header className="uw-enter relative z-20" style={delay(0)}>
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
          <Link
            href="/"
            aria-label="UNWRAP home"
            className="group inline-flex min-h-11 items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
          >
            <StarMark className="h-5 w-5 text-gold transition-transform duration-300 group-hover:rotate-[18deg]" />
            <span className="font-display text-lg font-semibold tracking-[0.2em] text-ink">
              UNWRAP
            </span>
          </Link>

          <Link
            href="/preview"
            className="uw-link min-h-11 rounded-full px-1 text-sm font-semibold"
          >
            See a sample
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col">
        <section className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-5 pb-16 pt-6 sm:gap-14 sm:px-8 sm:pb-24 sm:pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-28 lg:pt-16">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <p
              className="uw-enter inline-flex items-center gap-2 rounded-full border border-crimson/15 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-crimson-deep shadow-[0_6px_18px_-12px_rgba(122,31,43,0.5)] backdrop-blur-sm"
              style={delay(60)}
            >
              <StarMark className="h-3 w-3 text-gold" />
              Christmas Edition
            </p>

            <h1
              className="uw-enter mt-6 font-display text-[3rem] font-semibold leading-[0.92] tracking-[-0.02em] text-ink sm:text-7xl lg:text-[5.5rem]"
              style={delay(130)}
            >
              UNWRAP
            </h1>

            <p
              className="uw-enter mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg lg:text-xl"
              style={delay(200)}
            >
              Personalised digital surprises, crafted to be shared through
              unique links.
            </p>

            <div
              className="uw-enter mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
              style={delay(270)}
            >
              <Link href="/preview" className="uw-button uw-button-primary">
                Open a sample card
                <ArrowRight className="uw-button-arrow h-[18px] w-[18px]" />
              </Link>
              <Link href="#how-it-works" className="uw-button uw-button-ghost">
                See how it works
                <ArrowRight className="uw-button-arrow-down h-[18px] w-[18px] rotate-90" />
              </Link>
            </div>

            <p
              className="uw-enter mt-5 text-xs text-neutral-500 sm:text-[13px]"
              style={delay(340)}
            >
              A live preview of the Classic Pop-up Card — no sign-up needed.
            </p>
          </div>

          <div
            className="uw-enter flex justify-center lg:justify-end"
            style={delay(180)}
          >
            <HeroCard />
          </div>
        </section>

        <section
          id="how-it-works"
          aria-labelledby="how-it-works-title"
          className="relative scroll-mt-6 border-t border-ink/10 py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-crimson">
                How it works
              </p>
              <h2
                id="how-it-works-title"
                className="mt-3 text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-4xl"
              >
                A little surprise, in three quiet steps.
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-ink-soft sm:text-base">
                UNWRAP is built for thoughtful moments — a personal message, a
                card that opens, and one link to share.
              </p>
            </div>

            <ol className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-3 lg:gap-6">
              {STEPS.map((step) => (
                <li key={step.number} className="uw-step-reveal">
                  <article className="uw-step-card">
                    <div className="flex items-center justify-between gap-3">
                      <span className="uw-step-icon">{step.icon}</span>
                      <span
                        aria-hidden="true"
                        className="font-display text-2xl font-semibold text-ink/15"
                      >
                        {step.number}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-soft">
                      {step.description}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="sample-title"
          className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20 lg:pb-24"
        >
          <div className="uw-band px-6 py-10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <span className="absolute left-[10%] top-[20%] block h-1 w-1 rounded-full bg-gold/70" />
              <span className="absolute right-[14%] top-[24%] block h-1.5 w-1.5 rounded-full bg-white/45" />
              <span className="absolute bottom-[18%] left-[44%] block h-1 w-1 rounded-full bg-gold/40" />
            </div>

            <div className="relative max-w-xl text-center lg:text-left">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                <StarMark className="h-3 w-3" />
                Classic Pop-up Card
              </p>
              <h2
                id="sample-title"
                className="mt-3 text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.01em] text-white sm:text-4xl"
              >
                See a surprise unfold.
              </h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
                Open the live sample and watch it settle, unfold, and reveal
                its message.
              </p>
            </div>

            <div className="relative mt-7 flex justify-center lg:mt-0 lg:shrink-0">
              <Link
                href="/preview"
                className="uw-button uw-button-light w-full sm:w-auto"
              >
                Open a sample card
                <ArrowRight className="uw-button-arrow h-[18px] w-[18px]" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-ink/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:flex-row sm:px-8 sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <StarMark className="h-3.5 w-3.5 text-gold" />
            <span className="font-display text-sm font-semibold tracking-[0.18em] text-ink">
              UNWRAP
            </span>
            <span className="text-xs text-neutral-500">
              · Christmas Edition
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="flex items-center gap-6 text-xs font-medium"
          >
            <Link href="/preview" className="uw-link min-h-11">
              Sample card
            </Link>
            <Link href="#how-it-works" className="uw-link min-h-11">
              How it works
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
