import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronRight,
  CircleHelp,
  Code2,
  CodeXml,
  Lightbulb,
  MessageSquareText,
  ScanSearch,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const steps = [
  {
    number: "01",
    icon: Code2,
    title: "Choose your action",
    description: "Pick the kind of help that moves you forward.",
    details: ["Debug Code", "Explain Code", "Optimize Code"],
  },
  {
    number: "02",
    icon: CodeXml,
    title: "Provide your code",
    description:
      "Paste code into the editor and add a little context when it helps.",
    details: ["Your code", "The error or question", "What you expected"],
  },
  {
    number: "03",
    icon: ScanSearch,
    title: "Let AI dig in",
    description:
      "Gemini analyzes your code to find issues, explain logic, and spot improvements.",
    details: ["Context-aware analysis", "Clear reasoning", "Practical suggestions"],
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Learn and improve",
    description:
      "Get a useful answer, understand why it works, and take that knowledge with you.",
    details: ["Understand the why", "Review improvements", "Build confidence"],
  },
];

const features = [
  {
    icon: ScanSearch,
    label: "01 / DEBUG",
    title: "Smart debugging",
    description:
      "Get beyond the error message. Find the cause, see why it happens, and work through a practical fix.",
    accent: "purple",
  },
  {
    icon: MessageSquareText,
    label: "02 / EXPLAIN",
    title: "Code explanation",
    description:
      "Make unfamiliar code feel approachable with clear breakdowns, plain-language logic, and concepts that stick.",
    accent: "blue",
  },
  {
    icon: WandSparkles,
    label: "03 / OPTIMIZE",
    title: "Code optimization",
    description:
      "Spot opportunities to make code cleaner, easier to maintain, and more efficient—with the reasoning included.",
    accent: "purple",
  },
];

const principles = [
  {
    icon: CircleHelp,
    title: "Honest feedback",
    description:
      "A good mentor challenges a shaky assumption instead of simply agreeing with it.",
  },
  {
    icon: BrainCircuit,
    title: "Better decisions",
    description:
      "Focus on logical, practical solutions you can understand and make your own.",
  },
  {
    icon: Lightbulb,
    title: "Learn while building",
    description:
      "Turn the code you are already writing into a chance to strengthen your skills.",
  },
];

function Brand({ footer = false }) {
  return (
    <Link
      to="/"
      aria-label="DevMentor AI home"
      className={`group inline-flex items-center gap-2.5 ${footer ? "" : "shrink-0"}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-400/10 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.12)] transition group-hover:border-violet-300/40">
        <Code2 size={19} strokeWidth={2.2} />
      </span>
      <span className="text-[15px] font-semibold tracking-[-0.04em] text-white">
        DevMentor <span className="text-violet-300">AI</span>
      </span>
    </Link>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-300">
      <span className="h-px w-6 bg-violet-400/70" />
      {children}
    </div>
  );
}

function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[570px] px-3 pb-5 pt-4 sm:px-7 sm:pb-8 sm:pt-8">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[100px]" />
      <div className="pointer-events-none absolute right-4 top-4 h-40 w-40 rounded-full bg-blue-500/10 blur-[80px]" />

      <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d0f17]/95 shadow-[0_30px_100px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <div className="flex h-12 items-center justify-between border-b border-white/[0.07] px-4 sm:px-5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-rose-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-300/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          </div>
          <div className="flex items-center gap-2 text-[10px] font-medium text-slate-400 sm:text-xs">
            <Code2 size={13} className="text-violet-300" />
            debug-session.js
          </div>
          <div className="flex items-center gap-1.5 text-[9px] font-medium text-emerald-300 sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            READY
          </div>
        </div>

        <div className="grid min-h-[260px] sm:min-h-[286px] sm:grid-cols-[1.08fr_0.92fr]">
          <div className="border-b border-white/[0.07] p-4 sm:border-b-0 sm:border-r sm:p-5">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500">
                Your code
              </span>
              <span className="rounded-md border border-white/[0.07] px-2 py-1 text-[9px] text-slate-500">
                JavaScript
              </span>
            </div>
            <div className="space-y-2.5 font-mono text-[10px] leading-5 sm:text-[11px]">
              <p>
                <span className="mr-3 text-slate-700">01</span>
                <span className="text-violet-300">function</span>{" "}
                <span className="text-sky-300">getAverage</span>
                <span className="text-slate-400">(scores) {"{"}</span>
              </p>
              <p>
                <span className="mr-3 text-slate-700">02</span>
                <span className="text-slate-400">&nbsp; let total = 0;</span>
              </p>
              <p>
                <span className="mr-3 text-slate-700">03</span>
                <span className="text-slate-400">&nbsp; scores.forEach(</span>
              </p>
              <p className="rounded-md border border-rose-400/15 bg-rose-400/[0.06] py-0.5">
                <span className="mr-3 pl-1 text-slate-700">04</span>
                <span className="text-rose-300">
                  &nbsp;&nbsp; score =&gt; total + score
                </span>
              </p>
              <p>
                <span className="mr-3 text-slate-700">05</span>
                <span className="text-slate-400">&nbsp; );</span>
              </p>
              <p>
                <span className="mr-3 text-slate-700">06</span>
                <span className="text-violet-300">&nbsp; return</span>{" "}
                <span className="text-slate-400">total / scores.length;</span>
              </p>
              <p>
                <span className="mr-3 text-slate-700">07</span>
                <span className="text-slate-400">{"}"}</span>
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[9px] text-rose-300/90">
              <span className="h-1 w-1 rounded-full bg-rose-400" />
              Potential logic issue on line 04
            </div>
          </div>

          <div className="flex flex-col p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-300/15 bg-violet-400/10 text-violet-300">
                <Sparkles size={14} />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-slate-200">Your AI mentor</p>
                <p className="text-[9px] text-slate-500">A clearer way forward</p>
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
              <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                Here&apos;s what&apos;s happening
              </p>
              <p className="text-[10px] leading-[1.8] text-slate-400">
                The callback returns a value, but never adds it to{" "}
                <span className="font-mono text-sky-300">total</span>.
                <span className="mt-2 block text-slate-300">
                  Use <span className="font-mono text-violet-300">+=</span> to
                  accumulate each score.
                </span>
              </p>
            </div>
            <div className="mt-3 rounded-xl border border-emerald-300/10 bg-emerald-300/[0.035] p-3.5">
              <div className="mb-2 flex items-center gap-1.5 text-[9px] font-semibold text-emerald-300">
                <Check size={11} />
                A possible fix
              </div>
              <code className="font-mono text-[10px] text-slate-300">
                score =&gt; (total += score)
              </code>
            </div>
            <div className="mt-auto flex items-center gap-1.5 pt-4 text-[9px] text-slate-500">
              <Lightbulb size={11} className="text-amber-300" />
              Now you know why it works.
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -left-0 top-[30%] hidden items-center gap-2 rounded-xl border border-white/10 bg-[#11121b]/90 px-3 py-2.5 shadow-xl backdrop-blur-md sm:flex">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-400/10 text-rose-300">
          <ScanSearch size={14} />
        </span>
        <span className="text-[10px] font-medium text-slate-300">Issue spotted</span>
      </div>
      <div className="absolute -right-0 bottom-[13%] hidden items-center gap-2 rounded-xl border border-violet-300/15 bg-[#11121b]/95 px-3 py-2.5 shadow-xl backdrop-blur-md sm:flex">
        <Sparkles size={14} className="text-violet-300" />
        <span className="text-[10px] font-medium text-slate-300">
          Learn as you go
        </span>
      </div>
    </div>
  );
}

function StepCard({ step }) {
  const Icon = step.icon;

  return (
    <article className="group relative rounded-2xl border border-white/[0.08] bg-[#0c0e14]/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-300/25 hover:bg-[#10121b] sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <span className="font-mono text-xs font-medium tracking-[0.16em] text-violet-300">
          {step.number}
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/10 bg-violet-300/[0.07] text-violet-300 transition group-hover:border-violet-300/25 group-hover:bg-violet-300/[0.12]">
          <Icon size={19} strokeWidth={1.8} />
        </span>
      </div>
      <h3 className="text-[17px] font-semibold tracking-[-0.025em] text-white">
        {step.title}
      </h3>
      <p className="mt-2 min-h-[52px] text-[13px] leading-6 text-slate-400">
        {step.description}
      </p>
      <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4">
        {step.details.map((detail) => (
          <li key={detail} className="flex items-center gap-2.5 text-xs text-slate-400">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-violet-300/[0.09] text-violet-300">
              <Check size={10} strokeWidth={2.5} />
            </span>
            {detail}
          </li>
        ))}
      </ul>
    </article>
  );
}

function HowItWork() {
  const { isAuthenticated } = useAuth();
  const startPath = isAuthenticated ? "/ai" : "/register";

  return (
    <main className="min-h-screen scroll-smooth overflow-hidden bg-[#08090d] text-white selection:bg-violet-400/30 selection:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[540px] bg-[radial-gradient(ellipse_at_50%_-10%,rgba(91,64,180,0.2),transparent_65%)]" />

      <header className="relative z-10 border-b border-white/[0.07] bg-[#08090d]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            <Link
              to="/how-it-works"
              aria-current="page"
              className="relative py-2 text-[13px] font-medium text-white after:absolute after:inset-x-0 after:-bottom-[18px] after:h-0.5 after:rounded-full after:bg-violet-400"
            >
              How It Works
            </Link>
            {/* <Link to="/ai-mentor" className="py-2 text-[13px] font-medium text-slate-400 transition hover:text-white">
              AI Mentor
            </Link> */}
          </nav>
          <Link
            to={startPath}
            className="group inline-flex items-center gap-2 rounded-lg border border-violet-300/20 bg-violet-400/[0.12] px-4 py-2.5 text-xs font-semibold text-violet-100 transition hover:border-violet-300/40 hover:bg-violet-400/[0.2] sm:text-[13px]"
          >
            Get Started
            <ArrowUpRight size={14} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <nav aria-label="Mobile navigation" className="flex items-center justify-center gap-7 border-t border-white/[0.05] px-5 py-2.5 md:hidden">
          <Link to="/how-it-works" aria-current="page" className="text-xs font-medium text-violet-200">
            How It Works
          </Link>
          <Link to="/ai-mentor" className="text-xs font-medium text-slate-400 transition hover:text-white">
            AI Mentor
          </Link>
        </nav>
      </header>

      <section className="relative z-[1] mx-auto grid max-w-7xl items-center gap-5 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:min-h-[620px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-0 lg:px-10 lg:py-16">
        <div className="relative z-10 max-w-[590px]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-3 py-1.5 text-[10px] font-medium tracking-[0.08em] text-violet-200 sm:text-[11px]">
            <Sparkles size={13} className="text-violet-300" />
            YOUR AI-POWERED DEVELOPMENT COMPANION
          </div>
          <h1 className="text-[42px] font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[68px]">
            Your development
            <br className="hidden sm:block" /> journey,{" "}
            <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-blue-300 bg-clip-text text-transparent">
              simplified.
            </span>
          </h1>
          <p className="mt-6 max-w-[510px] text-[15px] leading-7 text-slate-400 sm:text-base sm:leading-8">
            From confusing errors to clean, optimized code. Let AI guide you
            through every step of development.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to={startPath}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-violet-600 px-5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(124,58,237,0.25)] transition hover:-translate-y-0.5 hover:from-violet-400 hover:to-violet-500 hover:shadow-[0_10px_36px_rgba(124,58,237,0.35)]"
            >
              Start Mentoring
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
            <a
              href="#steps"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.1] px-5 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.04] hover:text-white"
            >
              See how it works
              <ArrowDown size={14} />
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3 text-[11px] text-slate-500">
            <span className="flex -space-x-1.5" aria-hidden="true">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#08090d] bg-violet-400/20 text-[9px] text-violet-200">
                {"</>"}
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#08090d] bg-blue-400/20 text-blue-200">
                <BrainCircuit size={11} />
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#08090d] bg-slate-700 text-slate-200">
                <Check size={11} />
              </span>
            </span>
            <span>Thoughtful guidance at every step.</span>
          </div>
        </div>
        <HeroIllustration />
      </section>

      <section id="steps" className="relative z-[1] scroll-mt-20 border-y border-white/[0.06] bg-[#0b0c12]/70 px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
            <SectionEyebrow>Simple by design</SectionEyebrow>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-[42px]">
              From question to{" "}
              <span className="text-slate-500">understanding.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-[15px]">
              No complicated setup. Just bring your code, ask what you need, and
              learn something useful along the way.
            </p>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div aria-hidden="true" className="absolute left-[12%] right-[12%] top-[25px] hidden h-px bg-gradient-to-r from-violet-400/0 via-violet-400/30 to-blue-400/0 xl:block" />
            {steps.map((step) => (
              <StepCard key={step.number} step={step} />
            ))}
          </div>
          <div className="mt-9 flex items-center justify-center gap-2 text-xs text-slate-500">
            <span className="h-px w-7 bg-white/10" />
            Your code stays yours. Your understanding goes further.
            <span className="h-px w-7 bg-white/10" />
          </div>
        </div>
      </section>

      <section className="relative z-[1] mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <SectionEyebrow>Made for the messy middle</SectionEyebrow>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.045em] sm:text-[42px]">
              More than just{" "}
              <span className="text-slate-500">code fixes.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-400">
            Practical help for the moment you&apos;re in—and a little more
            confidence for the next one.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isBlue = feature.accent === "blue";

            return (
              <article
                key={feature.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0e14]/85 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/[0.15] hover:bg-[#10121a] sm:p-7"
              >
                <div className={`pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full blur-[70px] transition group-hover:opacity-80 ${isBlue ? "bg-blue-500/10" : "bg-violet-500/10"}`} />
                <div className="relative">
                  <div className="mb-9 flex items-center justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${isBlue ? "border-blue-300/15 bg-blue-300/[0.07] text-blue-300" : "border-violet-300/15 bg-violet-300/[0.07] text-violet-300"}`}>
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.16em] text-slate-600">
                      {feature.label}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.025em]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-6 text-slate-400">
                    {feature.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-[11px] font-medium text-slate-500 transition group-hover:text-slate-300">
                    A better way to build
                    <ChevronRight size={13} className="transition group-hover:translate-x-0.5" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="relative z-[1] border-y border-white/[0.06] bg-[#0b0c12]/75 px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="pointer-events-none absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-violet-600/[0.07] blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="max-w-xl">
            <SectionEyebrow>The way we think about AI</SectionEyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-[42px]">
              Don&apos;t just fix the code.
              <span className="mt-1 block bg-gradient-to-r from-violet-300 to-blue-300 bg-clip-text text-transparent">
                Understand it.
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400 sm:text-[15px]">
              The best answer doesn&apos;t just get you past an error. It helps
              you recognize the pattern next time—and trust your own thinking a
              little more.
            </p>
            <div className="mt-8 flex items-center gap-3 border-l border-violet-300/40 pl-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-300/[0.08] text-violet-300">
                <Sparkles size={16} />
              </span>
              <span className="text-xs font-medium text-slate-300">
                Clarity first. Copy-paste last.
              </span>
            </div>
          </div>
          <div className="space-y-3">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.title}
                  className="flex gap-4 rounded-2xl border border-white/[0.07] bg-[#0c0e14]/75 p-5 transition hover:border-violet-300/20 hover:bg-[#10121a] sm:gap-5 sm:p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-300/10 bg-violet-300/[0.06] text-violet-300">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="mb-1.5 flex items-center gap-2.5">
                      <h3 className="text-sm font-semibold text-slate-100">
                        {principle.title}
                      </h3>
                      <span className="font-mono text-[9px] text-slate-600">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="text-[13px] leading-6 text-slate-400">
                      {principle.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-[1] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-violet-300/[0.16] bg-[#0d0d17] px-6 py-14 text-center shadow-[0_20px_80px_rgba(0,0,0,0.3)] sm:px-12 sm:py-[72px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(124,58,237,0.22),transparent_60%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:38px_38px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-300/[0.09] text-violet-200">
              <Sparkles size={19} />
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-[42px]">
              Ready to become a{" "}
              <span className="bg-gradient-to-r from-violet-300 to-blue-300 bg-clip-text text-transparent">
                better developer?
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-[15px]">
              Your AI development mentor is ready. Start debugging, learning,
              and improving today.
            </p>
            <Link
              to={startPath}
              className="group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-violet-600 px-6 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(124,58,237,0.25)] transition hover:-translate-y-0.5 hover:from-violet-400 hover:to-violet-500"
            >
              Get Started
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative z-[1] border-t border-white/[0.07] bg-[#08090d]/80 px-5 pb-7 pt-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 pb-9 sm:flex-row sm:items-start">
            <div className="max-w-xs">
              <Brand footer />
              <p className="mt-3 text-xs leading-6 text-slate-500">
                A thoughtful AI companion for understanding code, solving
                problems, and growing as a developer.
              </p>
            </div>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 text-xs text-slate-400">
              <Link to="/" className="transition hover:text-white">Home</Link>
              <Link to="/how-it-works" className="transition hover:text-white">How It Works</Link>
              <Link to="/ai-mentor" className="transition hover:text-white">AI Mentor</Link>
              <Link to={startPath} className="transition hover:text-white">Get Started</Link>
            </nav>
          </div>
          <div className="flex flex-col gap-2 border-t border-white/[0.06] pt-5 text-[10px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} DevMentor AI. Built for curious developers.</span>
            <span className="inline-flex items-center gap-1.5">
              Made to help you understand <Code2 size={11} className="text-violet-300/70" />
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default HowItWork;
