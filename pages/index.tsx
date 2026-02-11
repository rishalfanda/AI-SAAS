"use client";

import Link from "next/link";
import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-32 h-80 w-80 rounded-full bg-blue-500/25 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 md:px-8 md:py-10">
        {/* Top nav */}
        <nav className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold text-blue-400 ring-1 ring-white/10">
              IG
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-white">
                IdeaGen Pro
              </span>
              <span className="text-xs text-slate-400">
                AI Agent business ideas
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <SignedOut>
              <SignInButton mode="modal">
                <button className="rounded-lg bg-white/10 px-4 py-2 text-xs font-medium text-slate-50 shadow-sm ring-1 ring-white/15 transition hover:bg-white/15">
                  Sign in
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link
                href="/product"
                className="hidden rounded-lg bg-blue-500 px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-blue-600 sm:inline-flex"
              >
                Go to app
              </Link>
              <UserButton />
            </SignedIn>
          </div>
        </nav>

        {/* Hero + pricing */}
        <section className="flex flex-1 flex-col gap-10 pb-10 md:flex-row md:items-center md:gap-12">
          {/* Hero text */}
          <div className="flex-1 space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-300 ring-1 ring-emerald-500/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Powered by Gemini
            </p>

            <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              Generate investor‑ready{" "}
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                business ideas
              </span>{" "}
              for the AI agent era.
            </h1>

            <p className="max-w-xl text-sm text-slate-300 sm:text-base">
              Stop staring at a blank page. IdeaGen Pro turns your cursor into
              a stream of structured, Markdown‑ready startup ideas tuned for AI
              agents, automations, and tools.
            </p>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="inline-flex items-center justify-center rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:scale-[1.02] hover:bg-blue-600">
                    Start free with Clerk
                  </button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <Link href="/product">
                  <button className="inline-flex items-center justify-center rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:scale-[1.02] hover:bg-blue-600">
                    Generate ideas now
                  </button>
                </Link>
              </SignedIn>
              <span className="text-xs text-slate-400">
                No credit card required · Cancel anytime
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="uppercase tracking-[0.18em] text-slate-500">
                Built for
              </span>
              <div className="flex flex-wrap gap-3 text-[11px]">
                <span className="rounded-full bg-white/5 px-3 py-1 text-slate-200 ring-1 ring-white/10">
                  Indie hackers
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-slate-200 ring-1 ring-white/10">
                  Agency owners
                </span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-slate-200 ring-1 ring-white/10">
                  AI tool builders
                </span>
              </div>
            </div>
          </div>

          {/* Pricing card */}
          <div className="w-full max-w-sm flex-shrink-0 rounded-2xl bg-slate-900/80 p-6 shadow-2xl shadow-slate-900/60 ring-1 ring-white/10 backdrop-blur md:p-7">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
              Premium plan
            </p>
            <div className="mb-4 flex items-baseline gap-1">
              <span className="text-4xl font-semibold text-white">$10</span>
              <span className="text-xs text-slate-400">/month</span>
            </div>
            <p className="mb-5 text-xs text-slate-300">
              For founders and builders who want high‑quality, ready‑to‑ship
              ideas instead of raw AI dumps.
            </p>

            <ul className="mb-6 space-y-2 text-sm text-slate-200">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Unlimited Gemini‑powered idea generations.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Structured Markdown output ready for Notion & decks.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Usage tied securely to your Clerk account.</span>
              </li>
            </ul>

            <SignedOut>
              <SignInButton mode="modal">
                <button className="mb-2 w-full rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100">
                  Upgrade & unlock premium
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/product">
                <button className="mb-2 w-full rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100">
                  Manage subscription
                </button>
              </Link>
            </SignedIn>

            <p className="mt-1 text-[11px] text-slate-500">
              Includes priority support, faster responses, and higher limits.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}