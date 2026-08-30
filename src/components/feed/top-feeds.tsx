
import Link from "next/link";
import { Flame } from "lucide-react";
import { type ArticleCardType } from "@/lib/queries";

export function TopFeeds({ articles, query = "" }: { articles: ArticleCardType[]; query?: string }) {
    if (articles.length === 0 && query) {
        return (
            <section className="mb-12">
                <div className="mb-4 flex items-center gap-2 border-b border-border pb-2">
                    <Flame className="h-4 w-4 text-primary" />
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-dim">
                        Search Results
                    </h2>
                </div>
                <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    No articles found matching "{query}".
                </div>
            </section>
        );
    }

    return (
        <section className="mb-12">
            <div className="mb-4 flex items-center gap-2 border-b border-border pb-2">
                <Flame className="h-4 w-4 text-primary" />
                <h2 className="text-sm font-semibold uppercase tracking-widest text-dim">
                    {query ? `Search Results for "${query}"` : "Top Feeds"}
                </h2>
                <span className="ml-auto text-[0.65rem] text-muted-foreground">
                    {articles.length} {articles.length === 1 ? "article" : "articles"}
                </span>
            </div>


            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article, index) => {
                    const params = new URLSearchParams();
                    if (query) {
                        params.set("q", query);
                    }
                    params.set("articleId", article.id.toString());

                    const href = `/?${params.toString()}`;

                    return (
                        <Link
                            key={article.id}
                            href={href} // <-- Use the dynamic href
                            scroll={false}
                            className="group flex flex-col border border-border bg-card transition-all hover:border-primary/50 hover:bg-card-hover"
                        >
                            <div className="relative h-40 w-full overflow-hidden border-b border-border">
                                <img
                                    src={article.image_url ?? ""}
                                    alt={article.title}
                                    className="h-full w-full object-cover opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                                />
                                <div className="absolute left-0 top-0 bg-background/80 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur-sm">
                                    {String(index + 1).padStart(2, "0")}
                                </div>
                            </div>

                            <div className="flex flex-1 flex-col p-5">
                                <h3 className="line-clamp-2 text-base tracking-tighter font-sans leading-snug text-foreground transition-colors group-hover:text-primary">
                                    {article.title}
                                </h3>

                                <div className="mt-auto flex items-center gap-2 pt-4 text-[0.65rem] uppercase tracking-wide text-dim">
                                    <span className="h-1.5 w-1.5 bg-primary" />
                                    {article.score.toFixed(1)}
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}