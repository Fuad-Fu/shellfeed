import Link from "next/link";
import { Article } from "@/lib/types";

interface ArticleCardProp{
    article: Article;
}
export default function ArticleCard({article}: ArticleCardProp) {
    return (
        <Link
            key={article.id}
            href={`/?articleId=${article.id}`}
            scroll={false}
            className="group flex flex-col border border-border bg-card transition-all hover:border-primary/50 hover:bg-card-hover"
        >
            <div className="relative h-40 w-full overflow-hidden border-b border-border">
                <img
                    src={article.image_url}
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
                    {article.source}
                </div>
            </div>
        </Link>
    )
}