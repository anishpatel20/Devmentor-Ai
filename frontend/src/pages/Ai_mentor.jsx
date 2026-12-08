import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    BookOpen,
    Bug,
    Check,
    ChevronDown,
    Clipboard,
    Code2,
    Copy,
    CornerDownLeft,
    FileCode2,
    Lightbulb,
    MessageSquareText,
    Plus,
    RotateCcw,
    Send,
    ShieldCheck,
    Sparkles,
    WandSparkles,
    X,
    Zap,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const SAMPLE_CODE = {
    JavaScript: `function getAverage(scores) {
  let total = 0;
  scores.forEach(score => total + score);
  return total / scores.length;
}`,
    TypeScript: `function getAverage(scores: number[]) {
  let total = 0;
  scores.forEach(score => total + score);
  return total / scores.length;
}`,
    Python: `def get_average(scores):
    total = 0
    for score in scores:
        total + score
    return total / len(scores)`,
    "C++": `double getAverage(const vector<int>& scores) {
  double total = 0;
  for (int score : scores) {
    total + score;
  }
  return total / scores.size();
}`,
};

const ACTIONS = [
    {
        id: "debug",
        number: "01",
        title: "Debug Code",
        description: "Find errors and understand why your code fails.",
        icon: Bug,
    },
    {
        id: "explain",
        number: "02",
        title: "Explain Code",
        description: "Understand your code step by step in simple language.",
        icon: BookOpen,
    },
    {
        id: "optimize",
        number: "03",
        title: "Optimize Code",
        description: "Improve performance, readability, and code quality.",
        icon: Zap,
    },
];

const PREVIEW_RESPONSES = {
    debug: {
        title: "Debugging walkthrough",
        summary:
            "The running total never changes, so this function returns 0 instead of the average.",
        sections: [
            {
                title: "Identified problem",
                body: "The callback calculates `total + score` but does not assign that value back to `total`.",
            },
            {
                title: "Why it happens",
                body: "`forEach` ignores the callback's return value. Since `total` stays 0, the final division cannot produce the expected average.",
            },
            {
                title: "Suggested solution",
                body: "Accumulate each score with `+=`, or use `reduce` to make the running total explicit.",
            },
            {
                title: "Corrected code",
                code: `function getAverage(scores) {
  const total = scores.reduce(
    (sum, score) => sum + score,
    0
  );
  return total / scores.length;
}`,
            },
        ],
    },
    explain: {
        title: "Code, made clearer",
        summary:
            "This function is intended to add a list of scores and divide the result by how many scores there are.",
        sections: [
            {
                title: "Code overview",
                body: "`getAverage` accepts an array, tracks a running total, and returns that total divided by the number of items.",
            },
            {
                title: "Step-by-step explanation",
                body: "1. `total` starts at 0.  2. `forEach` visits each score.  3. The callback currently calculates a sum without saving it.  4. The return statement divides the unchanged total by the array length.",
            },
            {
                title: "Important concepts",
                body: "A callback's return value is not automatically used by `forEach`. Use an assignment such as `total += score` to update an outer variable.",
            },
            {
                title: "One way to express the intent",
                code: `function getAverage(scores) {
  let total = 0;
  scores.forEach((score) => {
    total += score;
  });
  return total / scores.length;
}`,
            },
        ],
    },
    optimize: {
        title: "A cleaner approach",
        summary:
            "A `reduce` call can express the sum directly and removes the separate mutable accumulator.",
        sections: [
            {
                title: "Current issues",
                body: "The callback does not update `total`, which makes the current result incorrect. The separate accumulator also adds mutable state.",
            },
            {
                title: "Suggested improvements",
                body: "Use `reduce` with an explicit initial value. This keeps the accumulation in one expression and also handles an empty array without an undefined starting value.",
            },
            {
                title: "Optimized code",
                code: `function getAverage(scores) {
  if (scores.length === 0) return 0;
  const total = scores.reduce(
    (sum, score) => sum + score,
    0
  );
  return total / scores.length;
}`,
            },
            {
                title: "Performance benefits",
                body: "Both approaches visit each score once (O(n)). The main gain here is clearer intent and safer handling of an empty list—not a faster algorithm.",
            },
        ],
    },
};

function Logo() {
    return (
        <Link to="/" aria-label="DevMentor AI home" className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-400/10 text-violet-300">
                <Code2 size={19} />
            </span>
            <span className="text-sm font-semibold tracking-[-0.04em] text-white">
                DevMentor <span className="text-violet-300">AI</span>
            </span>
        </Link>
    );
}

function Navbar() {
    const { isAuthenticated, user } = useAuth();

    return (
        <header className="relative z-20 border-b border-white/[0.07] bg-[#08090d]/85 backdrop-blur-xl">
            <div className="mx-auto flex h-[66px] max-w-[1600px] items-center justify-between px-4 sm:px-7 lg:px-9">
                <Logo />
                <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
                    <Link
                        to="/how-it-works"
                        className="text-[13px] font-medium text-slate-400 transition hover:text-white"
                    >
                        How It Works
                    </Link>
                    <Link
                        to="/ai-mentor"
                        aria-current="page"
                        className="relative py-2 text-[13px] font-medium text-violet-200 after:absolute after:inset-x-0 after:-bottom-[18px] after:h-0.5 after:rounded-full after:bg-violet-400"
                    >
                        AI Mentor
                    </Link>
                </nav>
                {isAuthenticated ? (
                    <Link
                        to="/ai"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-300/30 hover:bg-violet-300/[0.06]"
                    >
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-violet-400/30 to-blue-400/20 text-[10px] font-semibold text-violet-100">
                            {(user?.name || user?.email || "D").slice(0, 1).toUpperCase()}
                        </span>
                        <span className="hidden sm:inline">{user?.name || "Workspace"}</span>
                    </Link>
                ) : (
                    <Link
                        to="/register"
                        className="inline-flex items-center gap-2 rounded-lg bg-violet-500 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-400 sm:px-4 sm:text-[13px]"
                    >
                        Get Started <ArrowRight size={14} />
                    </Link>
                )}
            </div>
            <nav aria-label="Mobile navigation" className="flex items-center justify-center gap-8 border-t border-white/[0.05] px-4 py-2.5 md:hidden">
                <Link to="/how-it-works" className="text-xs font-medium text-slate-400">
                    How It Works
                </Link>
                <Link to="/ai-mentor" aria-current="page" className="text-xs font-medium text-violet-200">
                    AI Mentor
                </Link>
            </nav>
        </header>
    );
}

function ActionSelector({ selectedAction, onSelect }) {
    return (
        <section aria-label="Choose an AI action" className="grid grid-cols-3 gap-2.5">
            {ACTIONS.map((action) => {
                const Icon = action.icon;
                const selected = selectedAction === action.id;

                return (
                    <button
                        key={action.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => onSelect(action.id)}
                        className={`group min-w-0 rounded-xl border p-3 text-left transition duration-200 sm:p-4 ${selected
                                ? "border-violet-300/40 bg-violet-400/[0.09] shadow-[inset_0_0_25px_rgba(139,92,246,0.06)]"
                                : "border-white/[0.08] bg-[#0c0e14]/80 hover:border-white/[0.16] hover:bg-white/[0.035]"
                            }`}
                    >
                        <div className="mb-2.5 flex items-center justify-between sm:mb-3">
                            <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${selected ? "bg-violet-300/15 text-violet-200" : "bg-white/[0.05] text-slate-400 group-hover:text-slate-200"}`}>
                                <Icon size={16} strokeWidth={1.8} />
                            </span>
                            <span className={`hidden font-mono text-[9px] tracking-wider sm:block ${selected ? "text-violet-300/80" : "text-slate-600"}`}>
                                {action.number}
                            </span>
                        </div>
                        <span className={`block truncate text-[11px] font-semibold sm:text-[13px] ${selected ? "text-white" : "text-slate-300"}`}>
                            {action.title}
                        </span>
                        <span className="mt-1.5 hidden text-[10px] leading-[1.55] text-slate-500 sm:block">
                            {action.description}
                        </span>
                    </button>
                );
            })}
        </section>
    );
}

function getTokenClass(token) {
    if (/^(\/\/|#)/.test(token)) return "text-slate-500";
    if (/^["'`]/.test(token)) return "text-emerald-300";
    if (/^\d/.test(token)) return "text-amber-200";
    if (/^(const|let|var|function|return|if|else|for|while|class|new|import|from|export|async|await|def|in|try|catch|public|double|int|void|vector|const)$/.test(token)) {
        return "text-violet-300";
    }
    return "text-slate-200";
}

function HighlightedCode({ code, scrollRef }) {
    const tokenPattern = /(\/\/.*|#.*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|return|if|else|for|while|class|new|import|from|export|async|await|def|in|try|catch|public|double|int|void|vector)\b|\b\d+(?:\.\d+)?\b)/g;
    const lines = code.split("\n");

    return (
        <pre
            ref={scrollRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre p-4 font-mono text-[12px] leading-6"
        >
            {lines.map((line, lineIndex) => (
                <span key={lineIndex} className="block h-6">
                    {line.split(tokenPattern).map((part, partIndex) => (
                        <span key={partIndex} className={getTokenClass(part)}>
                            {part}
                        </span>
                    ))}
                    {line.length === 0 ? " " : null}
                </span>
            ))}
        </pre>
    );
}

function CodeEditor({ code, setCode, language, setLanguage, onClear, onPaste }) {
    const textareaRef = useRef(null);
    const highlightRef = useRef(null);
    const gutterRef = useRef(null);
    const lineCount = Math.max(1, code.split("\n").length);

    const syncScroll = (event) => {
        if (highlightRef.current) {
            highlightRef.current.scrollTop = event.currentTarget.scrollTop;
            highlightRef.current.scrollLeft = event.currentTarget.scrollLeft;
        }
        if (gutterRef.current) {
            gutterRef.current.scrollTop = event.currentTarget.scrollTop;
        }
    };

    return (
        <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0d13]/95 shadow-[0_20px_65px_rgba(0,0,0,0.2)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-4 sm:px-5">
                <div>
                    <div className="flex items-center gap-2">
                        <h2 className="text-sm font-semibold text-slate-100">Your Code Workspace</h2>
                        <span className="rounded-full border border-white/[0.07] px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-slate-500">
                            Editor
                        </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">Share the code you&apos;re working through.</p>
                </div>
                <label className="relative inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] pl-2.5 pr-8 text-xs text-slate-300 focus-within:border-violet-300/40">
                    <FileCode2 size={14} className="text-violet-300" />
                    <span className="sr-only">Programming language</span>
                    <select
                        value={language}
                        onChange={(event) => setLanguage(event.target.value)}
                        className="h-9 cursor-pointer appearance-none bg-transparent pr-1 text-xs text-slate-200 outline-none"
                    >
                        {Object.keys(SAMPLE_CODE).map((option) => (
                            <option key={option} value={option} className="bg-[#11131b]">
                                {option}
                            </option>
                        ))}
                    </select>
                    <ChevronDown size={13} className="pointer-events-none absolute right-2.5 text-slate-500" />
                </label>
            </div>

            <div className="border-b border-white/[0.06] bg-[#0d0f16]">
                <div className="flex h-9 items-center justify-between border-b border-white/[0.05] px-4">
                    <div className="flex items-center gap-2 text-[10px] text-slate-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400/80" />
                        <span>untitled.{language === "Python" ? "py" : language === "C++" ? "cpp" : language === "TypeScript" ? "ts" : "js"}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <button type="button" onClick={onPaste} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px] text-slate-500 transition hover:bg-white/[0.05] hover:text-slate-200">
                            <Clipboard size={12} /> Paste
                        </button>
                        <button type="button" onClick={onClear} disabled={!code} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[10px] text-slate-500 transition hover:bg-white/[0.05] hover:text-slate-200 disabled:opacity-40">
                            <X size={12} /> Clear
                        </button>
                    </div>
                </div>

                <div className="relative h-[310px] overflow-hidden sm:h-[360px]">
                    <div
                        ref={gutterRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-12 overflow-hidden border-r border-white/[0.04] bg-[#0b0d13] px-3 py-4 text-right font-mono text-[11px] leading-6 text-slate-700"
                    >
                        {Array.from({ length: lineCount }, (_, index) => (
                            <span key={index} className="block h-6">{String(index + 1).padStart(2, "0")}</span>
                        ))}
                    </div>
                    <div className="absolute inset-y-0 left-12 right-0 overflow-hidden">
                        <HighlightedCode code={code} scrollRef={highlightRef} />
                        <textarea
                            ref={textareaRef}
                            aria-label="Code editor"
                            spellCheck="false"
                            autoCapitalize="off"
                            autoComplete="off"
                            autoCorrect="off"
                            value={code}
                            onChange={(event) => setCode(event.target.value)}
                            onScroll={syncScroll}
                            placeholder="Paste or type your code here..."
                            className="absolute inset-0 h-full w-full resize-none overflow-auto bg-transparent p-4 font-mono text-[12px] leading-6 text-transparent caret-violet-300 outline-none selection:bg-violet-400/25 placeholder:text-slate-700"
                        />
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-[10px] text-slate-600 sm:px-5">
                <span>Tip: Add context to get a more useful answer.</span>
                <span className="shrink-0">{lineCount} lines · {code.length} chars</span>
            </div>
        </section>
    );
}

function LoadingIndicator() {
    return (
        <div role="status" className="flex items-center gap-3 rounded-xl border border-violet-300/15 bg-violet-300/[0.045] px-4 py-3.5">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-violet-300/10 text-violet-300">
                <Sparkles size={15} className="animate-pulse" />
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-ping rounded-full bg-violet-300/70" />
            </span>
            <span className="min-w-0">
                <span className="block text-xs font-medium text-slate-200">Reviewing your code</span>
                <span className="mt-0.5 block text-[10px] text-slate-500">Preparing an illustrative preview…</span>
            </span>
            <span className="ml-auto flex gap-1" aria-hidden="true">
                <span className="h-1 w-1 animate-bounce rounded-full bg-violet-300/80 [animation-delay:-0.2s]" />
                <span className="h-1 w-1 animate-bounce rounded-full bg-violet-300/80 [animation-delay:-0.1s]" />
                <span className="h-1 w-1 animate-bounce rounded-full bg-violet-300/80" />
            </span>
            <span className="sr-only">Analyzing</span>
        </div>
    );
}

function CodeBlock({ code }) {
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState("");

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setCopyError("");
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopyError("Clipboard access is unavailable in this browser.");
        }
    };

    return (
        <div className="mt-2 overflow-hidden rounded-lg border border-white/[0.07] bg-[#080a0f]">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
                <span className="font-mono text-[9px] text-slate-600">suggested-code</span>
                <button type="button" onClick={copyCode} className="inline-flex items-center gap-1.5 text-[10px] text-slate-500 transition hover:text-violet-200">
                    {copied ? <Check size={11} /> : <Copy size={11} />}
                    {copied ? "Copied" : "Copy"}
                </button>
            </div>
            <pre className="overflow-x-auto p-3 font-mono text-[10px] leading-[1.8] text-slate-300 sm:text-[11px]"><code>{code}</code></pre>
            {copyError && <p role="status" className="px-3 pb-2 text-[10px] text-amber-300">{copyError}</p>}
        </div>
    );
}

function AIResponse({ response, language }) {
    if (!response) return null;

    return (
        <article className="overflow-hidden rounded-xl border border-violet-300/[0.14] bg-[#0c0e15]">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-3.5 py-3 sm:px-4">
                <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-300/10 text-violet-300">
                        <Sparkles size={14} />
                    </span>
                    <span className="truncate text-xs font-semibold text-slate-100">{response.title}</span>
                </div>
                <span className="shrink-0 rounded-full border border-violet-300/15 px-2 py-1 text-[9px] text-violet-200/80">
                    Sample response
                </span>
            </div>
            <div className="px-3.5 py-3.5 sm:px-4">
                <p className="mb-4 text-[11px] leading-[1.7] text-slate-300">{response.summary}</p>
                <div className="space-y-3">
                    {response.sections.map((section, index) => (
                        <section key={section.title} className="border-t border-white/[0.05] pt-3">
                            <h4 className="mb-1.5 flex items-center gap-2 text-[10px] font-semibold text-slate-200">
                                <span className="font-mono text-[9px] text-violet-300/70">0{index + 1}</span>
                                {section.title}
                            </h4>
                            {section.body && <p className="text-[10px] leading-[1.75] text-slate-400">{section.body}</p>}
                            {section.code && <CodeBlock code={section.code} />}
                        </section>
                    ))}
                </div>
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-300/10 bg-amber-300/[0.035] px-3 py-2.5">
                    <Lightbulb size={13} className="mt-0.5 shrink-0 text-amber-200/80" />
                    <p className="text-[10px] leading-5 text-slate-400">
                        Preview only: this example is illustrative and isn&apos;t generated from your code or sent to an AI service.
                        <span className="sr-only"> Language selected: {language}.</span>
                    </p>
                </div>
            </div>
        </article>
    );
}

function FeedbackCard() {
    return (
        <section className="rounded-xl border border-white/[0.07] bg-[#0c0e14]/70 p-4">
            <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-300/10 bg-blue-300/[0.06] text-blue-300">
                    <ShieldCheck size={16} />
                </span>
                <div className="min-w-0">
                    <h3 className="text-xs font-semibold text-slate-200">Honest Feedback</h3>
                    <p className="mt-1 text-[10px] leading-[1.7] text-slate-500">
                        Your AI mentor doesn&apos;t just agree with you. It evaluates your approach, identifies weaknesses, and suggests better solutions.
                    </p>
                </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Illustrative feedback states">
                <span className="rounded-md border border-emerald-300/10 bg-emerald-300/[0.04] px-2 py-1 text-[9px] text-emerald-200/75">Good approach</span>
                <span className="rounded-md border border-amber-300/10 bg-amber-300/[0.04] px-2 py-1 text-[9px] text-amber-200/75">Needs improvement</span>
                <span className="rounded-md border border-blue-300/10 bg-blue-300/[0.04] px-2 py-1 text-[9px] text-blue-200/75">Better alternative available</span>
            </div>
            <p className="mt-2 text-[9px] text-slate-600">Example labels only — not an assessment of your code.</p>
        </section>
    );
}

function EmptyState({ onTryExample }) {
    return (
        <div className="flex min-h-[290px] flex-col items-center justify-center px-5 py-8 text-center">
            <div className="relative mb-5">
                <div className="absolute inset-0 rounded-2xl bg-violet-500/15 blur-xl" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/15 bg-[#13111e] text-violet-300">
                    <WandSparkles size={23} strokeWidth={1.6} />
                </div>
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-[#0b0d13] bg-blue-400/15 text-blue-200">
                    <Code2 size={12} />
                </span>
            </div>
            <h3 className="text-base font-semibold tracking-[-0.02em] text-slate-100">
                Let&apos;s Build Something Better.
            </h3>
            <p className="mt-2 max-w-[280px] text-[11px] leading-5 text-slate-500">
                Paste your code, select an action, and let your AI mentor guide you.
            </p>
            <button
                type="button"
                onClick={onTryExample}
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-violet-300/15 px-3 py-2 text-[10px] font-medium text-violet-200 transition hover:border-violet-300/30 hover:bg-violet-300/[0.06]"
            >
                <Plus size={12} /> Try the example code
            </button>
        </div>
    );
}

function AIMentorChat({
    messages,
    onSend,
    chatInput,
    setChatInput,
    isTyping,
    isAnalyzing,
    response,
    language,
    onTryExample,
    onClearConversation,
}) {
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [messages, response, isTyping]);

    return (
        <section className="flex min-h-[570px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0d13]/95 shadow-[0_20px_65px_rgba(0,0,0,0.2)] md:min-h-[690px]">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-4 sm:px-5">
                <div className="flex items-center gap-3">
                    <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-300/[0.08] text-violet-200">
                        <Sparkles size={17} />
                        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0b0d13] bg-emerald-400" />
                    </span>
                    <div>
                        <h2 className="text-sm font-semibold text-slate-100">AI Mentor</h2>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-slate-500">
                            <span className="h-1 w-1 rounded-full bg-emerald-400" />
                            Ready when you are
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    title="Start a fresh conversation"
                    onClick={onClearConversation}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-white/[0.05] hover:text-slate-200"
                >
                    <RotateCcw size={14} />
                    <span className="sr-only">Start a fresh conversation</span>
                </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
                <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-300/10 text-violet-300">
                        <Sparkles size={13} />
                    </span>
                    <div className="max-w-[90%] rounded-xl rounded-tl-sm border border-white/[0.07] bg-white/[0.025] px-3.5 py-3">
                        <p className="text-[11px] leading-[1.7] text-slate-300">
                            Hey! I&apos;m your DevMentor. What would you like to work on today?
                        </p>
                        <span className="mt-2 block text-[9px] text-slate-600">Your coding companion</span>
                    </div>
                </div>

                {messages.map((message, index) => (
                    <div key={`${message.role}-${index}`} className={`flex items-start gap-2.5 ${message.role === "user" ? "justify-end" : ""}`}>
                        {message.role === "assistant" && (
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-300/10 text-violet-300">
                                <Sparkles size={13} />
                            </span>
                        )}
                        <div className={`max-w-[88%] rounded-xl px-3.5 py-3 ${message.role === "user" ? "rounded-tr-sm border border-violet-300/15 bg-violet-400/[0.1]" : "rounded-tl-sm border border-white/[0.07] bg-white/[0.025]"}`}>
                            <p className="whitespace-pre-wrap text-[11px] leading-[1.7] text-slate-300">{message.text}</p>
                        </div>
                        {message.role === "user" && (
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[10px] font-semibold text-slate-300">
                                Y
                            </span>
                        )}
                    </div>
                ))}

                {isTyping && <LoadingIndicator />}
                {isAnalyzing && <LoadingIndicator />}
                {response && !isAnalyzing && (
                    <>
                        <div className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-300/10 text-violet-300">
                                <Sparkles size={13} />
                            </span>
                            <div className="rounded-xl rounded-tl-sm border border-white/[0.07] bg-white/[0.025] px-3.5 py-3">
                                <p className="text-[11px] leading-[1.7] text-slate-300">
                                    Here&apos;s a sample {ACTIONS.find((action) => action.id === response.action)?.title.toLowerCase()} walkthrough. Check each step and see what makes the change work.
                                </p>
                            </div>
                        </div>
                        <AIResponse response={response.data} language={language} />
                        <p className="px-1 text-[9px] text-slate-600">
                            Sample UI preview only · No code has been sent to an AI service
                        </p>
                    </>
                )}

                {!messages.length && !response && !isAnalyzing && (
                    <EmptyState onTryExample={onTryExample} />
                )}
                <div ref={chatEndRef} />
            </div>

            <form onSubmit={onSend} className="border-t border-white/[0.07] p-3.5 sm:p-4">
                <div className="flex items-end gap-2 rounded-xl border border-white/[0.09] bg-[#080a0f] p-2 transition focus-within:border-violet-300/30">
                    <label htmlFor="mentor-chat-input" className="sr-only">Message your AI Mentor</label>
                    <textarea
                        id="mentor-chat-input"
                        value={chatInput}
                        onChange={(event) => setChatInput(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter" && !event.shiftKey) {
                                event.preventDefault();
                                event.currentTarget.form?.requestSubmit();
                            }
                        }}
                        rows={1}
                        maxLength={2000}
                        placeholder="Ask a follow-up or share more context..."
                        className="max-h-24 min-h-9 flex-1 resize-y bg-transparent px-2 py-2 text-[11px] leading-5 text-slate-200 outline-none placeholder:text-slate-600"
                    />
                    <button
                        type="submit"
                        disabled={!chatInput.trim() || isTyping || isAnalyzing}
                        aria-label="Send message"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500 text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                        <Send size={14} />
                    </button>
                </div>
                <div className="mt-2 flex items-center justify-between gap-3 px-1 text-[9px] text-slate-600">
                    <span className="flex items-center gap-1"><CornerDownLeft size={10} /> Enter to send · Shift + Enter for a new line</span>
                    <span>{chatInput.length}/2000</span>
                </div>
            </form>
        </section>
    );
}

function Ai_mentor() {
    const [selectedAction, setSelectedAction] = useState("debug");
    const [language, setLanguage] = useState("JavaScript");
    const [code, setCode] = useState(SAMPLE_CODE.JavaScript);
    const [response, setResponse] = useState(null);
    const [messages, setMessages] = useState([]);
    const [chatInput, setChatInput] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [notice, setNotice] = useState("");
    const analysisTimer = useRef(null);
    const chatTimer = useRef(null);

    useEffect(() => () => {
        window.clearTimeout(analysisTimer.current);
        window.clearTimeout(chatTimer.current);
    }, []);

    const clearConversation = () => {
        window.clearTimeout(analysisTimer.current);
        window.clearTimeout(chatTimer.current);
        setMessages([]);
        setResponse(null);
        setIsAnalyzing(false);
        setIsTyping(false);
    };

    const selectAction = (action) => {
        window.clearTimeout(analysisTimer.current);
        setIsAnalyzing(false);
        setSelectedAction(action);
        setResponse(null);
        setMessages([]);
        setNotice("");
    };

    const updateCode = (updatedCode) => {
        window.clearTimeout(analysisTimer.current);
        setIsAnalyzing(false);
        setCode(updatedCode);
        setResponse(null);
    };

    const analyzeCode = () => {
        if (!code.trim() || isAnalyzing) return;
        window.clearTimeout(analysisTimer.current);
        setNotice("");
        setResponse(null);
        setMessages((current) => [
            ...current,
            { role: "user", text: `Could you ${selectedAction} this ${language} code?` },
        ]);
        setIsAnalyzing(true);
        analysisTimer.current = window.setTimeout(() => {
            setResponse({ action: selectedAction, data: PREVIEW_RESPONSES[selectedAction] });
            setIsAnalyzing(false);
        }, 1000);
    };

    const sendMessage = (event) => {
        event.preventDefault();
        const text = chatInput.trim();
        if (!text || isTyping || isAnalyzing) return;
        setMessages((current) => [...current, { role: "user", text }]);
        setChatInput("");
        setIsTyping(true);
        window.clearTimeout(chatTimer.current);
        chatTimer.current = window.setTimeout(() => {
            setMessages((current) => [
                ...current,
                {
                    role: "assistant",
                    text: "This workspace is a UI preview, so follow-up replies are illustrative. Once connected to your AI service, this is where a context-aware answer will appear.",
                },
            ]);
            setIsTyping(false);
        }, 850);
    };

    const clearCode = () => {
        updateCode("");
        setResponse(null);
        setMessages([]);
        setNotice("");
    };

    const pasteCode = async () => {
        try {
            const clipboardText = await navigator.clipboard.readText();
            if (!clipboardText) {
                setNotice("Your clipboard is empty.");
                return;
            }
            updateCode(clipboardText);
            setNotice("");
        } catch {
            setNotice("Clipboard access is unavailable. Paste your code directly into the editor.");
        }
    };

    const tryExample = () => {
        updateCode(SAMPLE_CODE[language]);
        setNotice("");
    };

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#08090d] text-white selection:bg-violet-400/30 selection:text-white">
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[size:44px_44px]" />
            <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_50%_-20%,rgba(91,64,180,0.17),transparent_65%)]" />
            <Navbar />

            <div className="relative z-[1] mx-auto max-w-[1600px] px-4 pb-10 pt-8 sm:px-7 sm:pt-10 lg:px-9 lg:pt-12">
                <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                            <span className="h-px w-5 bg-violet-300/70" />
                            Your technical thinking partner
                        </div>
                        <h1 className="text-3xl font-semibold tracking-[-0.045em] sm:text-[38px]">
                            Your workspace<span className="text-violet-300">.</span>
                        </h1>
                        <p className="mt-2 max-w-xl text-xs leading-6 text-slate-400 sm:text-sm">
                            Work through a tricky bug, make sense of unfamiliar code, or find a cleaner approach.
                        </p>
                    </div>
                    <div className="flex items-center gap-2 self-start rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[10px] text-slate-500 sm:self-auto">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-300/80" />
                        Frontend UI preview
                    </div>
                </div>

                <div className="mb-3 flex items-center gap-2">
                    <MessageSquareText size={14} className="text-violet-300" />
                    <h2 className="text-xs font-semibold text-slate-300">Choose how to work through it</h2>
                    <span className="text-[10px] text-slate-600">· Select one to get started</span>
                </div>

                <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.12fr)_minmax(370px,0.88fr)] xl:gap-5">
                    <div className="space-y-4">
                        <ActionSelector selectedAction={selectedAction} onSelect={selectAction} />
                        <CodeEditor
                            code={code}
                            setCode={updateCode}
                            language={language}
                            setLanguage={(nextLanguage) => {
                                setLanguage(nextLanguage);
                                updateCode(SAMPLE_CODE[nextLanguage]);
                            }}
                            onClear={clearCode}
                            onPaste={pasteCode}
                        />
                        {notice && <p role="status" className="rounded-lg border border-amber-300/15 bg-amber-300/[0.04] px-3 py-2 text-[11px] text-amber-200/90">{notice}</p>}
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <button
                                type="button"
                                onClick={analyzeCode}
                                disabled={!code.trim() || isAnalyzing}
                                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-violet-600 px-5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(124,58,237,0.2)] transition hover:-translate-y-0.5 hover:from-violet-400 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        Analyzing your code…
                                    </>
                                ) : (
                                    <>
                                        Analyze My Code
                                        <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                                    </>
                                )}
                            </button>
                            <p className="flex items-center gap-1.5 text-[10px] leading-5 text-slate-600">
                                <Sparkles size={12} className="shrink-0 text-violet-300/70" />
                                Visual preview only — no code is sent to a service.
                            </p>
                        </div>
                        <FeedbackCard />
                    </div>

                    <AIMentorChat
                        messages={messages}
                        onSend={sendMessage}
                        chatInput={chatInput}
                        setChatInput={setChatInput}
                        isTyping={isTyping}
                        isAnalyzing={isAnalyzing}
                        response={response}
                        language={language}
                        onTryExample={tryExample}
                        onClearConversation={clearConversation}
                    />
                </div>

                <footer className="mt-8 flex flex-col gap-2 border-t border-white/[0.06] pt-5 text-[10px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
                    <span>DevMentor AI · A clearer way to work through code.</span>
                    <Link to="/how-it-works" className="inline-flex items-center gap-1.5 transition hover:text-slate-300">
                        See how it works <ArrowRight size={11} />
                    </Link>
                </footer>
            </div>
        </main>
    );
}

export default Ai_mentor;