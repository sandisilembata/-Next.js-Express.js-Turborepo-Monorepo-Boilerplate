import Link from "next/link";

import {
  ArrowRight,
  AudioLines,
  BarChart3,
  Check,
  ChevronDown,
  CirclePlay,
  Headphones,
  MessageSquareText,
  Mic2,
  Sparkles,
  UsersRound
} from "lucide-react";

const capabilities = [
  {
    icon: AudioLines,
    title: "Every conversation, understood",
    description:
      "Real-time transcription, automatic summaries, and searchable moments give every team the full picture."
  },
  {
    icon: Sparkles,
    title: "AI that moves work forward",
    description:
      "Surface coaching opportunities, resolve routine questions, and make every next step feel effortless."
  },
  {
    icon: BarChart3,
    title: "Performance you can act on",
    description:
      "See service levels, customer sentiment, and agent impact together — without waiting for a report."
  }
];

const bars = [
  36, 51, 43, 71, 58, 83, 69, 95, 75, 88, 64, 78, 100, 84, 94, 73, 89, 62, 80, 57, 72, 49, 67, 41
];

function ProductPreview() {
  return (
    <div className="relative mx-auto mt-14 w-full max-w-6xl">
      <div className="bg-primary/10 absolute -inset-5 -z-10 rounded-[2rem] blur-3xl" />
      <div className="border-border bg-card overflow-hidden rounded-2xl border shadow-2xl shadow-slate-900/10">
        <div className="flex min-h-[31rem]">
          <aside className="border-border bg-muted/60 hidden w-56 shrink-0 flex-col border-r p-5 md:flex">
            <div className="text-foreground flex items-center gap-2 font-semibold">
              <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
                <AudioLines className="size-4" />
              </span>
              Dialpad
            </div>
            <div className="mt-9 flex flex-col gap-1 text-sm">
              <div className="bg-primary/10 text-primary flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium">
                <BarChart3 className="size-4" />
                Overview
              </div>
              <div className="text-muted-foreground flex items-center gap-3 px-3 py-2.5">
                <Headphones className="size-4" />
                Contact center
              </div>
              <div className="text-muted-foreground flex items-center gap-3 px-3 py-2.5">
                <UsersRound className="size-4" />
                People
              </div>
              <div className="text-muted-foreground flex items-center gap-3 px-3 py-2.5">
                <MessageSquareText className="size-4" />
                Conversations
              </div>
            </div>
            <div className="border-border bg-card mt-auto rounded-xl border p-3">
              <div className="flex items-center gap-2 text-xs font-medium">
                <span className="bg-primary size-2 rounded-full" />
                AI is listening
              </div>
              <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                12 conversations analyzed this hour
              </p>
            </div>
          </aside>
          <div className="min-w-0 flex-1 p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-muted-foreground text-xs font-medium tracking-[.12em] uppercase">
                  Customer contact center
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                  Good morning, Alex
                </h3>
              </div>
              <div className="border-border flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs">
                <span className="bg-primary size-2 rounded-full" />
                Live overview <ChevronDown className="size-3" />
              </div>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                ["Service level", "94.8%", "+4.2%"],
                ["Avg. speed to answer", "18 sec", "−12 sec"],
                ["Customer CSAT", "4.8 / 5", "+0.3"],
                ["AI resolutions", "38%", "+8.1%"]
              ].map(([label, value, delta]) => (
                <div key={label} className="border-border rounded-xl border p-4">
                  <p className="text-muted-foreground text-xs">{label}</p>
                  <p className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{value}</p>
                  <p className="text-primary mt-1 text-xs font-medium">
                    {delta} <span className="text-muted-foreground font-normal">vs last week</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
              <div className="border-border rounded-xl border p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold">Customer experience</h4>
                    <p className="text-muted-foreground mt-1 text-xs">Calls handled, today</p>
                  </div>
                  <span className="text-muted-foreground text-xs">
                    Today <ChevronDown className="inline size-3" />
                  </span>
                </div>
                <div className="mt-5 flex h-28 items-end gap-1.5" aria-label="Calls handled chart">
                  {bars.map((height, index) => (
                    <div
                      key={index}
                      className="bg-primary/70 flex-1 rounded-t-sm"
                      style={{ height: `${height}%`, opacity: 0.35 + index / 40 }}
                    />
                  ))}
                </div>
                <div className="text-muted-foreground mt-2 flex justify-between text-[10px]">
                  <span>8 AM</span>
                  <span>10 AM</span>
                  <span>12 PM</span>
                  <span>2 PM</span>
                  <span>4 PM</span>
                </div>
              </div>
              <div className="border-border rounded-xl border p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold">Team availability</h4>
                  <span className="text-primary text-xs">View team</span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {["AR", "MK", "JL", "ST"].map((initials, i) => (
                      <span
                        key={initials}
                        className={`border-card flex size-8 items-center justify-center rounded-full border-2 text-[10px] font-semibold ${i % 2 ? "bg-muted text-foreground" : "bg-primary/10 text-primary"}`}
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                  <p className="text-muted-foreground text-xs">
                    <strong className="text-foreground">18 agents</strong> online now
                  </p>
                </div>
                <div className="bg-muted/70 mt-5 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <span className="bg-primary size-2 rounded-full" />
                    AI-powered queue
                  </div>
                  <p className="mt-2 text-2xl font-semibold">
                    7{" "}
                    <span className="text-muted-foreground text-sm font-normal">
                      customers waiting
                    </span>
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">Estimated wait: under 1 min</p>
                </div>
              </div>
            </div>
            <div className="bg-primary/5 mt-4 flex items-center gap-3 rounded-xl px-4 py-3">
              <div className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-full">
                <Mic2 className="size-4" />
              </div>
              <p className="min-w-0 flex-1 truncate text-xs">
                <strong>AI moment · 2 min ago</strong>
                <span className="text-muted-foreground ml-2">
                  Customer intent detected: billing question resolved in 42 seconds
                </span>
              </p>
              <ArrowRight className="text-muted-foreground size-4" />
            </div>
          </div>
        </div>
      </div>
      <div className="border-border bg-card absolute -top-5 -right-3 hidden items-center gap-2 rounded-full border px-4 py-2 text-xs shadow-lg sm:flex">
        <span className="bg-primary size-2 rounded-full" />
        All systems operational
      </div>
    </div>
  );
}

export function DialpadLanding() {
  return (
    <div className="bg-background overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label="Dialpad home"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight"
        >
          <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-xl">
            <AudioLines className="size-5" />
          </span>
          dialpad
        </Link>
        <nav
          aria-label="Main navigation"
          className="text-muted-foreground hidden items-center gap-8 text-sm font-medium md:flex"
        >
          <a className="hover:text-foreground transition" href="#platform">
            Platform
          </a>
          <a className="hover:text-foreground transition" href="#ai">
            AI that works
          </a>
          <a className="hover:text-foreground transition" href="#customers">
            Customers
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-muted-foreground hover:text-foreground hidden text-sm font-medium transition sm:inline"
          >
            Sign in
          </Link>
          <Link
            href="/contact-center"
            className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
          >
            Explore dashboard <ArrowRight className="size-4" />
          </Link>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-5 pt-12 pb-14 sm:px-8 sm:pt-20 sm:pb-20 lg:px-10 lg:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="border-primary/20 bg-primary/5 text-primary mx-auto inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold">
              <Sparkles className="size-3.5" />
              The AI-native customer contact center
            </div>
            <h1 className="mt-7 text-4xl leading-[1.08] font-semibold tracking-[-.045em] text-balance sm:text-6xl lg:text-7xl">
              Every conversation is a chance to <span className="text-primary">be better.</span>
            </h1>
            <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
              Bring every customer moment into focus. Dialpad connects your team with real-time AI,
              actionable insights, and the tools to make service feel effortless.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact-center"
                className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:opacity-90"
              >
                See the dashboard <ArrowRight className="size-4" />
              </Link>
              <a
                href="#platform"
                className="border-border hover:bg-muted inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition"
              >
                <CirclePlay className="size-4" />
                Explore the platform
              </a>
            </div>
            <p className="text-muted-foreground mt-5 text-xs">
              One workspace. Every channel. Intelligence in every interaction.
            </p>
          </div>
          <ProductPreview />
        </section>

        <section id="platform" className="border-border bg-muted/50 border-y">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[.8fr_1.2fr] md:items-center md:py-20 lg:px-10">
            <div>
              <p className="text-primary text-xs font-semibold tracking-[.15em] uppercase">
                From hello to handled
              </p>
              <h2 className="mt-4 max-w-lg font-serif text-3xl leading-tight font-semibold tracking-[-.035em] text-balance sm:text-4xl">
                The complete picture, while it&apos;s still happening.
              </h2>
              <p className="text-muted-foreground mt-4 max-w-md text-sm leading-relaxed sm:text-base">
                Your team shouldn&apos;t have to choose between being present with customers and
                knowing what&apos;s working. Bring calls, messages, coaching, and insights together.
              </p>
              <Link
                href="/contact-center"
                className="text-primary mt-6 inline-flex items-center gap-2 text-sm font-semibold"
              >
                See your team in action <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="border-border bg-card rounded-2xl border p-5">
                <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
                  <Headphones className="size-5" />
                </div>
                <h3 className="mt-4 font-semibold">One connected center</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  Voice and digital support work together with one view of every customer.
                </p>
              </div>
              <div className="border-border bg-card rounded-2xl border p-5 sm:translate-y-7">
                <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
                  <Mic2 className="size-5" />
                </div>
                <h3 className="mt-4 font-semibold">Real-time AI assistance</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  Transcription, summaries, and guidance arrive as the conversation unfolds.
                </p>
              </div>
              <div className="border-border bg-card rounded-2xl border p-5">
                <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
                  <UsersRound className="size-5" />
                </div>
                <h3 className="mt-4 font-semibold">Coaching that scales</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  Turn everyday conversations into timely, thoughtful coaching moments.
                </p>
              </div>
              <div className="border-border bg-card rounded-2xl border p-5 sm:translate-y-7">
                <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
                  <MessageSquareText className="size-5" />
                </div>
                <h3 className="mt-4 font-semibold">Customer context, carried forward</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  Help customers pick up right where they left off across every interaction.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="ai" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-primary text-xs font-semibold tracking-[.15em] uppercase">
                Intelligence built in
              </p>
              <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-[-.035em] text-balance sm:text-4xl">
                Less searching. More solving.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
              Make every agent more confident and every customer conversation more useful, with AI
              that works in the flow of service.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <article key={title} className="border-border bg-card rounded-2xl border p-6">
                <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="customers" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-10">
          <div className="bg-primary text-primary-foreground overflow-hidden rounded-3xl px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="text-primary-foreground/70 text-xs font-semibold tracking-[.15em] uppercase">
                  The next conversation starts here
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-.035em] text-balance sm:text-4xl">
                  Give every customer a reason to stay.
                </h2>
                <p className="text-primary-foreground/80 mt-4 max-w-xl text-sm leading-relaxed sm:text-base">
                  See how an AI-native contact center can help your team show up at its best.
                </p>
              </div>
              <Link
                href="/contact-center"
                className="bg-background text-foreground inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full px-5 py-3 text-sm font-semibold transition hover:opacity-90 md:self-auto"
              >
                Explore the workspace <Check className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-border border-t">
        <div className="text-muted-foreground mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <Link href="/" className="text-foreground flex items-center gap-2 font-semibold">
            <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-lg">
              <AudioLines className="size-4" />
            </span>
            dialpad
          </Link>
          <span>AI-native customer contact center</span>
          <span>© {new Date().getFullYear()} Dialpad</span>
        </div>
      </footer>
    </div>
  );
}
