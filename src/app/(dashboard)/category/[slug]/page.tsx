import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticlesByCategory } from "@/lib/queries";

const validCategories = ["cves", "writeups", "news", "videos"] as const;
type CategorySlug = (typeof validCategories)[number];

export const revalidate = 300;

export default async function CategoryPage({
    params,
    searchParams,
}: {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ q?: string }>;
}) {
    const { slug } = await params;
    const { q } = await searchParams;
    const query = q || "";

    if (!validCategories.includes(slug as CategorySlug)) {
        notFound();
    }

    // 3. Fetch real data from Supabase
    const articles = await getArticlesByCategory(slug, query);

    return (
        <div className="flex flex-col">
            {/* Page Header */}
            <div className="mb-6 flex items-center gap-2 border-b border-border pb-2">
                {query ?
                    (<h2 className="text-base font-semibold uppercase tracking-widest text-dim">
                        {`Search Results for "${query}"`}
                    </h2>) :
                    (<h1 className="text-lg md:text-xl font-bold uppercase tracking-tight text-foreground">
                        <span className="text-primary">~/</span>
                        {slug}
                    </h1>)

                }
                <span className="ml-auto text-xs text-muted-foreground">
                    {articles.length} articles
                </span>
            </div>

            {/* Articles Grid or Empty State */}
            {articles.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article) => {

                        const params = new URLSearchParams();
                        if (query) {
                            params.set("q", query);
                        }

                        params.set("articleId", article.id.toString());
                        const href = `/category/${slug}?${params.toString()}`;

                        return (
                            <Link
                                key={article.id}
                                href={href}
                                scroll={false}
                                className="group flex flex-col border border-border bg-card transition-all hover:border-primary/50 hover:bg-card-hover"
                            >
                                <div className="relative h-40 w-full overflow-hidden border-b border-border">
                                    <img
                                        src={article.image_url ?? ""}
                                        alt={article.title}
                                        className="h-full w-full object-cover opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                                    />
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
            ) : (
                <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    {query ? (
                        <span>No articles found matching "{query}" in {slug}.</span>
                    ) : (
                        <span>Database pipeline for <span className="text-primary uppercase">{slug}</span> is not connected yet. Check back soon.</span>
                    )}
                </div>
            )}
        </div>
    );
}