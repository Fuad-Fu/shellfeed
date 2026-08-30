"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import { ArticleReader } from "./article-reader";
import { type Article } from "@/db/schema";
import { ExternalLink } from "lucide-react";
import { ArticleContentSkeleton } from "./feed-skeleton";
import { Skeleton } from "../ui/skeleton";


const fetchArticle = async (id: string): Promise<Article> => {
    const res = await fetch(`/api/articles/${id}`);
    if (!res.ok) throw new Error("Network response was not ok");
    return res.json();
};

function SheetLogic() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const articleId = searchParams.get("articleId");


    const { data: article, isLoading, isError } = useQuery({
        queryKey: ["article", articleId],
        queryFn: () => fetchArticle(articleId!),

        enabled: !!articleId,
    });

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            const params = new URLSearchParams(searchParams.toString());
            params.delete("articleId");
            router.replace(`${pathname}?${params.toString()}`, { scroll: false });
        }
    };

    return (
        <Sheet open={!!articleId} onOpenChange={handleOpenChange}>
            <SheetContent
                side="right"
                className="w-full! md:max-w-5xl! overflow-y-auto border-l border-border bg-background p-0 inset-y-0 right-0! sm:right-10! lg:right-[calc((100vw-1200px)/2+40px)]! 2xl:right-[calc((100vw-1440px)/2+40px)]!"
            >
                {isLoading ? (
                    // 1. Full Page Skeleton Loading State
                    <div className="flex flex-col">
                        <div className="p-6 text-left border-b border-border">
                            <Skeleton className="h-3 w-24 mb-3" />
                            <Skeleton className="h-6 w-full mb-2" />
                            <Skeleton className="h-6 w-3/4 mb-4" />
                            <Skeleton className="h-3 w-32" />
                        </div>
                        <div className="p-6">
                            {/* 2. Article Content Skeleton */}
                            <ArticleContentSkeleton />
                        </div>
                    </div>
                ) : isError ? (
                    <div className="p-8 text-sm text-destructive">Error loading article. Check console.</div>
                ) : article ? (
                    <>
                        <SheetHeader className="p-6 text-left border-b border-border">
                            <SheetDescription className="flex items-center gap-2 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                                <span className="h-1.5 w-1.5 bg-primary" />
                                {article.date}
                            </SheetDescription>
                            <SheetTitle className="text-2xl font-bold leading-tight tracking-tight">
                                {article.title}
                            </SheetTitle>
                            <a
                                href={article.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex w-fit items-center gap-1.5 text-xs text-primary hover:underline"
                            >
                                View Original Source <ExternalLink className="h-3 w-3" />
                            </a>
                        </SheetHeader>

                        <div className="p-6">
                            <ArticleReader content={article.content_blocks as any} />
                        </div>
                    </>
                ) : null}
            </SheetContent>
        </Sheet>
    );
}

export function ArticleSheet() {
    return (
        <Suspense fallback={null}>
            <SheetLogic />
        </Suspense>
    );
}