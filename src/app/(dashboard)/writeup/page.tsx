import { Suspense } from "react";
import { WriteupGrid } from "@/components/writeup/writeup-grid";
import { MobileTagFilter } from "@/components/shared/Popover-filter";
import { WRITEUP_TAGS } from "@/lib/types";

export const revalidate = 300;

export default async function WriteupPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; tag?: string }>;
}) {
    const { q, tag } = await searchParams;
    const query = q || "";
    const activeTag = tag || "";

    const gridKey = `${query}-${activeTag}`;

    return (
        <div className="flex flex-col">
            <div className="hidden sticky top-0 z-20 -mx-2 mb-6 md:flex items-center gap-2 border-b border-border bg-background/95 backdrop-blur-sm px-4 py-4">
                <h1 className="text-lg md:text-xl font-bold uppercase tracking-tight text-foreground">
                    <span className="text-primary">~/</span> writeup
                </h1>
            </div>

            <Suspense fallback={null}>
                <MobileTagFilter tags={WRITEUP_TAGS} basePath="/writeup" />
            </Suspense>

            <Suspense key={gridKey} fallback={<WriteupGridSkeleton />}>
                <WriteupGrid query={query} tag={activeTag} />
            </Suspense>
        </div>
    );
}

function WriteupGridSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col border border-border bg-card">
                    <div className="h-40 w-full border-b border-border bg-muted animate-pulse" />
                    <div className="flex flex-1 flex-col p-5">
                        <div className="h-4 w-full mb-2 bg-muted animate-pulse" />
                        <div className="h-4 w-2/3 mb-4 bg-muted animate-pulse" />
                        <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                            <div className="h-3 w-16 bg-muted animate-pulse" />
                            <div className="h-5 w-14 bg-muted animate-pulse" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}