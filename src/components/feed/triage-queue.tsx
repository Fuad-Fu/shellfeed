import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { mockArticles } from "@/lib/mock-data";

export function TriageQueue() {
    // Sort by AI score descending, take top 5
    const top5 = [...mockArticles]
        .sort((a, b) => (b.ai_score ?? 0) - (a.ai_score ?? 0))
        .slice(0, 5);

    return (
        <section className="mb-12">
            {/* Section Header */}
            <div className="mb-4 flex items-center gap-2 border-b border-border pb-2">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <h2 className="text-sm font-semibold uppercase tracking-widest text-dim">
                    Triage Queue
                </h2>
                <span className="ml-auto text-[0.65rem] text-muted-foreground">
                    Top 5 Highest Scored Threats
                </span>
            </div>

            {/* Horizontal Scroll Container */}
            <div className="flex gap-4 overflow-x-auto pb-4 md:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {top5.map((article, index) => (
                    <Link
                        key={article.id}
                        href={article.url}
                        target="_blank"
                        className="group flex w-[280px] shrink-0 flex-col border border-border bg-card transition-all hover:border-warning/50 hover:bg-card-hover md:w-[300px]"
                    >
                        {/* Image & Score Badge */}
                        <div className="relative h-32 w-full overflow-hidden border-b border-border">
                            {/* Using standard img for mock data. We will swap to next/image when Supabase is connected */}
                            <img
                                src={article.image_url}
                                alt={article.title}
                                className="h-full w-full object-cover opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                            />
                            {/* Rank */}
                            <div className="absolute left-0 top-0 bg-background/80 px-2 py-1 text-[0.65rem] font-bold text-foreground backdrop-blur-sm">
                                {String(index + 1).padStart(2, "0")}
                            </div>
                            {/* AI Score Badge */}
                            <div className="absolute right-2 top-2 flex items-center gap-1 border border-warning/30 bg-background/80 px-2 py-1 text-xs font-bold text-warning backdrop-blur-sm">
                                <AlertTriangle className="h-3 w-3" />
                                {article.ai_score?.toFixed(1)}
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col p-4">
                            <h3 className="line-clamp-2 text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-warning">
                                {article.title}
                            </h3>

                            {/* Footer */}
                            <div className="mt-auto flex items-center gap-2 pt-4 text-[0.65rem] uppercase tracking-wide text-dim">
                                <span className="h-1.5 w-1.5 bg-primary" />
                                {article.source}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}