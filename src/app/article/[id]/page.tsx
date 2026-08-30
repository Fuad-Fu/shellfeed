import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { mockArticles } from "@/lib/mock-data";
import { ArticleReader } from "@/components/feed/article-reader";

export default async function ArticlePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const article = mockArticles.find((a) => a.id === id);

    if (!article) {
        notFound();
    }

    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-4">

            {/* Back Button */}
            <Link
                href="/"
                className="flex w-fit items-center gap-2 text-xs uppercase tracking-widest text-dim transition-colors hover:text-primary"
            >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Feed
            </Link>

            {/* Header */}
            <div className="flex flex-col gap-4 border-b border-border pb-6">
                <div className="flex items-center gap-2 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    <span className="h-1.5 w-1.5 bg-primary" />
                    {article.source}
                    <span>·</span>
                    <span>{article.date}</span>
                </div>

                <h1 className="text-2xl font-bold leading-tight tracking-tight md:text-3xl">
                    {article.title}
                </h1>

                <p className="text-sm text-dim">{article.description}</p>

                {/* Link to original source */}
                <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-fit items-center gap-1.5 text-xs text-primary hover:underline"
                >
                    View Original Source
                    <ExternalLink className="h-3 w-3" />
                </a>
            </div>

            {/* Render the Scraped Content */}
            <ArticleReader content={article.content} />
        </div>
    );
}