import { notFound } from "next/navigation";
import ArticleCard from "@/components/feed/article-card";
import { mockArticles } from "@/lib/mock-data";

// 1. Define valid categories
const validCategories = ["cves", "writeups", "news", "videos"] as const;
type CategorySlug = (typeof validCategories)[number];

export default async function CategoryPage({
    params,
    searchParams,
}: {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ q?: string }>;
}) {
    const { slug } = await params;
    const { q } = await searchParams;
    const query = q?.toLowerCase() || "";

    if (!validCategories.includes(slug as CategorySlug)) {
        notFound();
    }


    let filteredArticles = mockArticles;
    if (slug === "cves") {
        filteredArticles = mockArticles.filter((a) => a.is_cve);
    } else {
        filteredArticles = mockArticles.filter((a) => a.category === slug);
    }

    if (query) {
        filteredArticles = filteredArticles.filter(
            (a) => a.title.toLowerCase().includes(query) || a.description.toLowerCase().includes(query)
        );
    }

    return (
        <div className="flex flex-col">
            <div className="my-5 flex items-center gap-2 border-b border-border pb-2">
                <h1 className="text-sm md:text-lg font-bold uppercase tracking-tight text-foreground">
                    <span className="text-primary">~/</span>
                    {` ${slug}`}
                </h1>
                <span className="ml-auto text-xs text-muted-foreground">
                    {filteredArticles.length} articles
                </span>
            </div>


            {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredArticles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            ) : (
                <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    <span className="text-primary">$</span> No articles found matching "{q}".
                </div>
            )}
        </div>
    );
}