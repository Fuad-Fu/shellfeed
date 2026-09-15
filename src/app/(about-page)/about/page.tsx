import Link from "next/link";
import { ArrowLeft, Terminal, Cpu, Database, BrainCircuit, Code2, ShieldCheck, TerminalSquare, UserCircle, Layers } from "lucide-react";
import { HoloBadgeIcon } from "@/components/icons/icons";

export const metadata = {
    title: "About — Shellfeed",
    description: "Shellfeed is an AI-powered security intelligence feed that curates the latest hacking articles, writeups, and threat news.",
};

export default function AboutPage() {
    return (
        <div className="w-full">

            <Link
                href={"/"}
                className="md:fixed hidden -mx-4 md:mx-0 md:flex w-fit p-2 mt-4 bg-card items-center gap-2 border border-border text-xs uppercase tracking-widest text-dim transition-colors hover:border-primary hover:text-primary shadow-[2px_2px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#00ff88]"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Feed
            </Link>

            <div className="mx-auto flex w-full max-w-4xl flex-col gap-16 py-10">

                {/* 1. Hero / Manifesto */}
                <section className="md:mt-10 flex flex-col gap-6">

                    <h1 className="glitch text-xl md:text-3xl font-extrabold leading-none tracking-tighter text-foreground" data-text="SHELLFEED">
                        SHELLFEED
                    </h1>

                    <p className="max-w-3xl text-base md:text-[1.2rem] text-dim leading-sung">
                        Shellfeed is an AI-powered security feed built for ethical hackers who want to spend more time learning and less time searching. Feeds are filtered and scored on learning value surfacing only the content that makes you a sharper.
                    </p>
                </section>

                {/* 2. The Problem vs The Solution */}
                <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {/* The Problem */}
                    <div className="border-2 border-destructive/30 bg-card p-6 shadow-[4px_4px_0px_0px_rgba(255,68,102,0.1)]">
                        <div className="mb-4 flex items-center gap-2 border-b-2 border-destructive/30 pb-2">
                            <span className="h-2 w-2 bg-destructive" />
                            <h2 className="font-mono text-sm font-bold uppercase tracking-widest text-destructive">THE PROBLEM</h2>
                        </div>
                        <p className="text-[0.9rem] leading-relaxed text-foreground/80">
                            Finding good security content is hard. Not because it doesn't exist because it's buried. There's no ranking, no filter, and no way to tell which content will actually teach you something until you've already wasted the time.
                        </p>
                    </div>

                    {/* The Solution */}
                    <div className="border-2 border-primary/30 bg-card p-6 shadow-[4px_4px_0px_0px_rgba(0,255,136,0.1)]">
                        <div className="mb-4 flex items-center gap-2 border-b-2 border-primary/30 pb-2">
                            <span className="h-2 w-2 bg-primary animate-pulse" />
                            <h2 className="font-mono text-sm font-bold uppercase tracking-widest text-primary">THE SOLUTION</h2>
                        </div>
                        <p className="text-[0.9rem] leading-relaxed text-foreground/80">
                            Shellfeed finds the content that adds real knowledge. Every writeup, video, and news item is scored on learning value, tagged by topic, and ranked. so the deep walkthroughs, the real techniques, and the videos that actually teach surface to the top.
                        </p>
                    </div>
                </section>

                {/* 3. The Pipeline Architecture */}
                <section className="flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <Cpu className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-extrabold uppercase tracking-tight text-foreground">THE ARCHITECTURE</h2>
                    </div>

                    {/* Pipeline Steps */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                        <div className="flex flex-col gap-4 border-2 border-border bg-background p-4 shadow-[3px_3px_0px_0px_#1a1a1a]">

                            <span className=" flex items-center gap-3 text-[0.9rem] font-bold uppercase text-foreground">  <Code2 className="h-6 w-6 text-primary" /> Ingestion</span>

                            <p className="text-sm text-dim">Python scraper pulls writeups, news articles and videos.</p>
                        </div>

                        <div className="flex flex-col gap-4 border-2 border-border bg-background p-4 shadow-[3px_3px_0px_0px_#1a1a1a]">
                            <span className=" flex items-center gap-3 text-[0.9rem] font-bold uppercase text-foreground">  <BrainCircuit className="h-6 w-6 text-primary" /> AI Processing</span>
                            <p className="text-sm text-dim">The Backend uses LLMs to analyze, summarize, and assign an AI score (1-10).</p>
                        </div>

                        <div className="flex flex-col gap-4 border-2 border-border bg-background p-4 shadow-[3px_3px_0px_0px_#1a1a1a]">
                            <span className=" flex items-center gap-3 text-[0.9rem] font-bold uppercase text-foreground">  <Database className="h-6 w-6 text-primary" /> Storage</span>
                            <p className="text-sm text-dim">Clean and structured data stored securely in Supabase (PostgreSQL).</p>
                        </div>

                        <div className="flex flex-col gap-4 border-2 border-border bg-background p-4 shadow-[3px_3px_0px_0px_#1a1a1a]">
                            <span className=" flex items-center gap-3 text-[0.9rem] font-bold uppercase text-foreground">  <Terminal className="h-6 w-6 text-primary" /> Delivery</span>

                            <p className="text-sm text-dim">The Frontend renders the feed at the edge, caching aggressively for instant load.</p>
                        </div>
                    </div>
                </section>

                {/* 4. The Tech Stack */}
                <section className="flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <Layers className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-extrabold uppercase tracking-tight text-foreground">THE STACK</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                        {[
                            { name: "Next.js 16", desc: "App Router & RSC" },
                            { name: "Tailwind v4", desc: "CSS-first config" },
                            { name: "Shadcn", desc: "UI components" },
                            { name: "Drizzle ORM", desc: "Type-safe SQL" },
                            { name: "Supabase", desc: "PostgreSQL DB" },
                            { name: "Python-Backend", desc: "AI pipeline" },
                        ].map((tech) => (
                            <div key={tech.name} className="group flex flex-col gap-2 border-2 border-border bg-card p-4 transition-all hover:border-primary hover:shadow-[3px_3px_0px_0px_#00ff88]">
                                <h3 className="font-mono text-sm font-bold text-foreground group-hover:text-primary">{tech.name}</h3>
                                <span className="text-[0.65rem] uppercase tracking-widest text-dim">{tech.desc}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 5. Developer Section */}
                <section className="flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <HoloBadgeIcon className="h-8 w-8 text-primary" />
                        <h2 className="text-xl font-extrabold uppercase tracking-tight text-foreground">THE DEVELOPER</h2>
                    </div>

                    <div className="border-2 border-border bg-card shadow-[6px_6px_0px_0px_#1a1a1a] overflow-hidden">
                        {/* Terminal Header */}
                        <div className="flex items-center gap-2 border-b-2 border-border bg-background px-4 py-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-destructive/80"></span>
                            <span className="h-2.5 w-2.5 rounded-full bg-warning/80"></span>
                            <span className="h-2.5 w-2.5 rounded-full bg-primary/80"></span>
                            <span className="ml-auto font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                                profile.sh
                            </span>
                        </div>

                        {/* Terminal Body */}
                        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-3">
                            {/* Avatar / Icon Block */}
                            <div className="flex flex-col items-center justify-center gap-3 border-2 border-border bg-background p-6">
                                {/* Using a Lucide icon as a placeholder. You can replace this with an <Image> component if you have a profile picture. */}
                                <div className="hidden md:flex h-20 w-20 items-center justify-center text-primary">
                                    <HoloBadgeIcon className="h-20 w-20 text-primary" />
                                </div>
                                <h3 className="font-mono text-base font-bold text-foreground">Fuad Abdulkerim</h3>
                                <span className="text-[0.6rem] uppercase tracking-widest text-dim">Hacker | Developer </span>
                            </div>

                            {/* Bio & Links */}
                            <div className="flex flex-col gap-4 md:col-span-2">
                                <div className="font-mono text-sm leading-relaxed text-dim">
                                    <span className="text-primary">$</span> cat bio.txt
                                    <br />
                                    <p className="mt-4 text-[0.9rem] text-foreground/80">
                                        I'm an ethical hacker transitioning into Software development. I built Shellfeed to learn the entire stack while building, and also to stay updated on cyber security while focusing on the development.
                                    </p>
                                </div>

                                <div className="mt-auto flex flex-wrap gap-4 pt-4">
                                    <a
                                        href="https://github.com/Fuad-fu"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 border-2 border-border bg-background px-4 py-2 text-xs font-bold uppercase tracking-widest text-dim shadow-[2px_2px_0px_0px_#1a1a1a] transition-all hover:text-primary hover:border-primary hover:shadow-[3px_3px_0px_0px_#00ff88]"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentcolor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github">
                                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37.0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44.0 0020 4.77 5.07 5.07.0 0019.91 1S18.73.65 16 2.48a13.38 13.38.0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07.0 005 4.77 5.44 5.44.0 003.5 8.55c0 5.42 3.3 6.61 6.44 7A3.37 3.37.0 009 18.13V22"></path>

                                        </svg>
                                        GitHub

                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Footer / End of File */}
                <div className="mt-5 md:mt-10 flex justify-center">
                    <div className="hidden md:block border-2 border-dashed border-border px-6 py-3 text-xs font-mono text-muted-foreground">
                        EOF_REACHED
                    </div>

                    <Link
                        href={"/"}
                        className="md:fixed -mx-4 md:mx-0 flex w-fit p-2 mt-4 bg-card items-center gap-2 border border-border text-xs uppercase tracking-widest text-dim transition-colors hover:border-primary hover:text-primary shadow-[2px_2px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#00ff88]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Feed
                    </Link>
                </div>

            </div>
        </div >
    );
}