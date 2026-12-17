"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import {
  Activity,
  AudioLines,
  BarChart3,
  Bell,
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Headphones,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  Phone,
  Search,
  Settings2,
  Sparkles,
  UsersRound,
  X
} from "lucide-react";

const calls = [
  {
    initials: "JM",
    name: "Jordan Mitchell",
    topic: "Order status · #DP-4021",
    channel: "Voice",
    wait: "00:42",
    sentiment: "Positive",
    agent: "A. Rivera",
    tone: "blue"
  },
  {
    initials: "SK",
    name: "Samira Khan",
    topic: "Billing question · #DP-4018",
    channel: "Voice",
    wait: "01:18",
    sentiment: "Needs attention",
    agent: "M. Kim",
    tone: "mint"
  },
  {
    initials: "DL",
    name: "Devon Lee",
    topic: "Account access · #DP-4015",
    channel: "Chat",
    wait: "02:06",
    sentiment: "Neutral",
    agent: "J. Lewis",
    tone: "slate"
  },
  {
    initials: "AC",
    name: "Avery Chen",
    topic: "Product setup · #DP-4012",
    channel: "Voice",
    wait: "00:26",
    sentiment: "Positive",
    agent: "S. Taylor",
    tone: "mint"
  },
  {
    initials: "RP",
    name: "Riley Patel",
    topic: "Returns · #DP-4009",
    channel: "Chat",
    wait: "03:14",
    sentiment: "Neutral",
    agent: "Unassigned",
    tone: "blue"
  }
];

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Conversations", icon: MessageSquareText },
  { label: "Contact center", icon: Headphones },
  { label: "People", icon: UsersRound },
  { label: "AI insights", icon: Sparkles },
  { label: "Analytics", icon: BarChart3 }
];

const volumeBars = [
  36, 50, 42, 65, 57, 80, 65, 92, 76, 88, 62, 74, 100, 81, 92, 74, 86, 60, 78, 53, 68, 44, 61, 38
];

function AgentAvatar({ initials, tone = "blue" }: { initials: string; tone?: string }) {
  const toneClass =
    tone === "mint"
      ? "bg-accent text-foreground"
      : tone === "slate"
        ? "bg-muted text-muted-foreground"
        : "bg-primary/10 text-primary";
  return (
    <span
      className={`flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${toneClass}`}
    >
      {initials}
    </span>
  );
}

function MetricCard({
  label,
  value,
  change,
  icon: Icon
}: {
  label: string;
  value: string;
  change: string;
  icon: typeof Phone;
}) {
  return (
    <article className="border-border bg-card rounded-2xl border p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-xs font-medium sm:text-sm">{label}</p>
        <span className="bg-muted text-muted-foreground flex size-8 items-center justify-center rounded-lg">
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-2">
        <p className="text-2xl font-semibold tracking-tight sm:text-3xl">{value}</p>
        <span className="bg-accent text-foreground mb-1 rounded-full px-2 py-1 text-[10px] font-semibold sm:text-xs">
          {change}
        </span>
      </div>
    </article>
  );
}

export function ContactCenterDashboard() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [period, setPeriod] = useState("Today");
  const [channel, setChannel] = useState("All channels");
  const [query, setQuery] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredCalls = useMemo(
    () =>
      calls.filter((call) => {
        const matchesQuery = `${call.name} ${call.topic} ${call.agent}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesChannel = channel === "All channels" || call.channel === channel;
        return matchesQuery && matchesChannel;
      }),
    [channel, query]
  );

  return (
    <div className="bg-muted/40 text-foreground min-h-screen">
      {notice && (
        <div
          role="status"
          className="border-border bg-card fixed top-4 right-4 z-50 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg"
        >
          <Check className="text-primary size-4" />
          {notice}
          <button onClick={() => setNotice("")} aria-label="Dismiss notification">
            <X className="size-4" />
          </button>
        </div>
      )}
      <div className="flex min-h-screen">
        <aside
          className={`${mobileMenuOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden"} border-border bg-card w-64 shrink-0 flex-col overflow-y-auto overscroll-contain border-r px-4 py-5 lg:sticky lg:top-0 lg:flex lg:h-screen`}
        >
          <div className="flex items-center justify-between px-2">
            <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
              <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-xl">
                <AudioLines className="size-5" />
              </span>
              dialpad
            </Link>
            <button
              className="text-muted-foreground hover:bg-muted rounded-lg p-2 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="border-border bg-muted/50 mt-8 rounded-xl border px-3 py-2.5">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[.12em] uppercase">
              Workspace
            </p>
            <button className="mt-1 flex w-full items-center justify-between text-sm font-semibold">
              Northstar Support <ChevronDown className="text-muted-foreground size-4" />
            </button>
          </div>
          <nav aria-label="Workspace navigation" className="mt-6 flex flex-col gap-1">
            {navItems.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => {
                  setActiveNav(label);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${activeNav === label ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
              >
                <Icon className="size-[18px]" />
                {label}
                {label === "Conversations" && (
                  <span className="bg-primary text-primary-foreground ml-auto rounded-md px-1.5 py-0.5 text-[10px] font-semibold">
                    7
                  </span>
                )}
              </button>
            ))}
          </nav>
          <div className="text-muted-foreground mt-8 px-3 text-[10px] font-semibold tracking-[.13em] uppercase">
            Manage
          </div>
          <nav className="mt-2 flex flex-col gap-1">
            <button
              onClick={() =>
                setNotice("Integrations are ready to configure in workspace settings.")
              }
              className="text-muted-foreground hover:bg-muted flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium"
            >
              <Settings2 className="size-[18px]" />
              Integrations
            </button>
            <button
              onClick={() => setNotice("Help center opened in a new workspace panel.")}
              className="text-muted-foreground hover:bg-muted flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium"
            >
              <CircleHelp className="size-[18px]" />
              Help center
            </button>
          </nav>
          <div className="bg-primary text-primary-foreground mt-auto rounded-2xl p-4">
            <div className="bg-background/15 flex size-9 items-center justify-center rounded-xl">
              <Bot className="size-5" />
            </div>
            <p className="mt-3 text-sm font-semibold">AI is on your team</p>
            <p className="text-primary-foreground/75 mt-1 text-xs leading-relaxed">
              See what your conversations are telling you.
            </p>
            <button
              onClick={() => {
                setActiveNav("AI insights");
                setNotice("AI insights are ready to explore.");
              }}
              className="mt-3 flex items-center gap-1 text-xs font-semibold"
            >
              Explore AI insights <ChevronRight className="size-3" />
            </button>
          </div>
          <div className="border-border mt-4 flex items-center gap-3 border-t px-2 pt-4">
            <AgentAvatar initials="AR" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Alex Rivera</p>
              <p className="text-muted-foreground text-xs">Team administrator</p>
            </div>
            <button
              onClick={() => setNotice("Account settings are up to date.")}
              aria-label="Account settings"
            >
              <MoreHorizontal className="text-muted-foreground size-5" />
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="border-border bg-background/95 sticky top-0 z-30 flex h-16 items-center justify-between border-b px-4 backdrop-blur sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="hover:bg-muted rounded-lg p-2 lg:hidden"
              >
                <Menu className="size-5" />
              </button>
              <div className="text-muted-foreground hidden items-center gap-2 text-xs sm:flex">
                <span>Northstar Support</span>
                <ChevronRight className="size-3" />
                <span className="text-foreground font-medium">{activeNav}</span>
              </div>
              <span className="text-sm font-semibold sm:hidden">{activeNav}</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="border-border hidden items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:flex">
                <span
                  className={`size-2 rounded-full ${isAvailable ? "bg-primary" : "bg-muted-foreground"}`}
                />
                {isAvailable ? "All systems operational" : "Availability paused"}
              </div>
              <button
                onClick={() => setNotice("You are all caught up.")}
                className="text-muted-foreground hover:bg-muted relative rounded-lg p-2"
                aria-label="Notifications"
              >
                <Bell className="size-[18px]" />
                <span className="bg-primary absolute top-1.5 right-1.5 size-2 rounded-full" />
              </button>
              <AgentAvatar initials="AR" />
            </div>
          </header>

          <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="text-primary flex items-center gap-2 text-xs font-semibold tracking-[.12em] uppercase">
                  <Activity className="size-3.5" />
                  Live contact center
                </div>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Your team, in the moment.
                </h1>
                <p className="text-muted-foreground mt-1 text-sm">
                  A clear view of every conversation and the people behind it.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="border-border bg-card text-muted-foreground rounded-full border px-3 py-1.5 text-[10px] font-medium">
                  Illustrative demo data
                </span>
                <div
                  className="border-border bg-card flex rounded-xl border p-1"
                  role="group"
                  aria-label="Report period"
                >
                  {["Today", "7 days", "30 days"].map((item) => (
                    <button
                      key={item}
                      onClick={() => setPeriod(item)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${period === item ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setIsAvailable(!isAvailable)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${isAvailable ? "border-border bg-card text-foreground border" : "bg-primary text-primary-foreground"}`}
                >
                  {isAvailable ? "Pause availability" : "Resume availability"}
                </button>
              </div>
            </div>

            {activeNav !== "Overview" && (
              <div className="border-border bg-card mt-6 flex items-center justify-between rounded-xl border px-4 py-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="bg-primary/10 text-primary flex size-8 items-center justify-center rounded-lg">
                    <Sparkles className="size-4" />
                  </span>
                  <span>
                    <strong>{activeNav}</strong>
                    <span className="text-muted-foreground ml-2">workspace view</span>
                  </span>
                </div>
                <button
                  onClick={() => setActiveNav("Overview")}
                  className="text-primary text-xs font-semibold"
                >
                  Back to overview
                </button>
              </div>
            )}

            <section
              aria-label="Contact center metrics"
              className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
            >
              <MetricCard
                label="Conversations"
                value={period === "Today" ? "1,284" : period === "7 days" ? "8,942" : "36,108"}
                change="↑ 12.8%"
                icon={Phone}
              />
              <MetricCard label="Service level" value="94.8%" change="↑ 4.2 pts" icon={Activity} />
              <MetricCard label="Avg. answer time" value="18 sec" change="↓ 12 sec" icon={Clock3} />
              <MetricCard
                label="Customer CSAT"
                value="4.8 / 5"
                change="↑ 0.3 pts"
                icon={Sparkles}
              />
            </section>

            <div className="mt-4 grid gap-4 xl:grid-cols-[1.55fr_1fr]">
              <section className="border-border bg-card rounded-2xl border p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold tracking-tight">Conversation volume</h2>
                    <p className="text-muted-foreground mt-1 text-xs">
                      Handled conversations · {period.toLowerCase()}
                    </p>
                  </div>
                  <button
                    className="border-border flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium"
                    onClick={() =>
                      setNotice(`Showing conversation volume for ${period.toLowerCase()}.`)
                    }
                  >
                    {period} <ChevronDown className="size-3.5" />
                  </button>
                </div>
                <div
                  className="mt-6 flex h-40 items-end gap-1.5 sm:gap-2"
                  aria-label="Bar chart of conversation volume"
                >
                  {volumeBars.map((height, index) => (
                    <div
                      key={index}
                      title={`${height * 12} conversations`}
                      className="bg-primary/70 hover:bg-primary flex-1 rounded-t-md transition"
                      style={{ height: `${height}%`, opacity: 0.35 + index / 45 }}
                    />
                  ))}
                </div>
                <div className="border-border text-muted-foreground mt-3 flex justify-between border-t pt-3 text-[10px] sm:text-xs">
                  <span>8:00 AM</span>
                  <span>10:00 AM</span>
                  <span>12:00 PM</span>
                  <span>2:00 PM</span>
                  <span>4:00 PM</span>
                  <span>6:00 PM</span>
                </div>
              </section>
              <section className="border-border bg-card rounded-2xl border p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold tracking-tight">Team availability</h2>
                    <p className="text-muted-foreground mt-1 text-xs">Across all queues</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveNav("People");
                      setNotice("Showing people in your contact center.");
                    }}
                    className="text-primary text-xs font-semibold"
                  >
                    View team
                  </button>
                </div>
                <div className="mt-5 flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {["AR", "MK", "JL", "ST", "+14"].map((initials, i) => (
                      <span
                        key={initials}
                        className={`border-card flex size-9 items-center justify-center rounded-full border-2 text-[10px] font-semibold ${i % 2 ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary"}`}
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className="text-lg font-semibold">
                      18 <span className="text-muted-foreground text-sm font-medium">of 24</span>
                    </p>
                    <p className="text-muted-foreground text-xs">agents available</p>
                  </div>
                </div>
                <div className="bg-muted mt-5 h-2 overflow-hidden rounded-full">
                  <div className="bg-primary h-full w-3/4 rounded-full" />
                </div>
                <div className="mt-3 flex justify-between text-xs">
                  <span className="text-muted-foreground">Capacity utilization</span>
                  <span className="font-semibold">76%</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <div className="bg-muted/70 rounded-xl p-3">
                    <p className="text-muted-foreground text-xs">On calls</p>
                    <p className="mt-1 text-lg font-semibold">12</p>
                  </div>
                  <div className="bg-muted/70 rounded-xl p-3">
                    <p className="text-muted-foreground text-xs">Available</p>
                    <p className="mt-1 text-lg font-semibold">6</p>
                  </div>
                </div>
              </section>
            </div>

            <section className="border-border bg-card mt-4 overflow-hidden rounded-2xl border">
              <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-semibold tracking-tight">Live conversations</h2>
                    <span className="bg-accent flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold">
                      <span className="bg-primary size-1.5 rounded-full" />
                      Live
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-1 text-xs">
                    Monitor active customer interactions across your queues.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="border-border flex min-w-44 items-center gap-2 rounded-lg border px-3 py-2">
                    <Search className="text-muted-foreground size-4 shrink-0" />
                    <span className="sr-only">Search conversations</span>
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      className="placeholder:text-muted-foreground w-full bg-transparent text-xs outline-none"
                      placeholder="Search conversations"
                    />
                  </label>
                  <label className="sr-only" htmlFor="channel-filter">
                    Filter by channel
                  </label>
                  <select
                    id="channel-filter"
                    value={channel}
                    onChange={(event) => setChannel(event.target.value)}
                    className="border-border bg-card rounded-lg border px-3 py-2 text-xs"
                  >
                    <option>All channels</option>
                    <option>Voice</option>
                    <option>Chat</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-xs">
                  <thead className="border-border bg-muted/50 text-muted-foreground border-y text-[10px] tracking-[.1em] uppercase">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Customer</th>
                      <th className="px-4 py-3 font-semibold">Channel</th>
                      <th className="px-4 py-3 font-semibold">Wait time</th>
                      <th className="px-4 py-3 font-semibold">AI sentiment</th>
                      <th className="px-4 py-3 font-semibold">Assigned agent</th>
                      <th className="px-4 py-3 font-semibold">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-border divide-y">
                    {filteredCalls.map((call) => (
                      <tr key={call.topic} className="hover:bg-muted/40 transition">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <AgentAvatar initials={call.initials} tone={call.tone} />
                            <span>
                              <strong className="block text-xs font-semibold">{call.name}</strong>
                              <span className="text-muted-foreground mt-1 block text-[10px]">
                                {call.topic}
                              </span>
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-muted-foreground inline-flex items-center gap-1.5">
                            {call.channel === "Voice" ? (
                              <Phone className="size-3.5" />
                            ) : (
                              <MessageSquareText className="size-3.5" />
                            )}
                            {call.channel}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 font-mono font-medium">{call.wait}</td>
                        <td className="px-4 py-3.5">
                          <span className="bg-muted rounded-full px-2.5 py-1 text-[10px] font-medium">
                            {call.sentiment}
                          </span>
                        </td>
                        <td className="text-muted-foreground px-4 py-3.5">{call.agent}</td>
                        <td className="px-4 py-3.5">
                          <button
                            onClick={() => setNotice(`Opening conversation with ${call.name}.`)}
                            aria-label={`Open conversation with ${call.name}`}
                            className="text-muted-foreground hover:bg-muted rounded-lg p-2"
                          >
                            <ChevronRight className="size-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredCalls.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="text-muted-foreground px-5 py-10 text-center text-sm"
                        >
                          No conversations match your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="border-border text-muted-foreground flex items-center justify-between border-t px-5 py-3 text-xs">
                <span>Showing {filteredCalls.length} of 1,284 conversations</span>
                <button
                  onClick={() => {
                    setActiveNav("Conversations");
                    setNotice("Showing all conversations.");
                  }}
                  className="text-primary font-semibold"
                >
                  View all conversations <ChevronRight className="ml-1 inline size-3.5" />
                </button>
              </div>
            </section>
            <footer className="text-muted-foreground mt-6 flex flex-col gap-2 pb-4 text-[10px] sm:flex-row sm:items-center sm:justify-between">
              <span>
                Sample workspace · Metrics are illustrative, not connected to a live account
              </span>
              <button
                onClick={() => setNotice("Workspace settings are up to date.")}
                className="flex items-center gap-1 self-start"
              >
                <Settings2 className="size-3" />
                Workspace settings
              </button>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
