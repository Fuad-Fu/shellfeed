import { Skeleton } from "@/components/ui/skeleton";

export function MainFeedSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="flex flex-col border border-border bg-card">
                    {/* Fake Image */}
                    <Skeleton className="h-40 w-full border-b border-border" />
                    <div className="flex flex-1 flex-col p-5">
                        {/* Fake Title */}
                        <Skeleton className="mb-2 h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        {/* Fake Footer */}
                        <div className="mt-auto flex items-center gap-2 pt-4">
                            <Skeleton className="h-1.5 w-1.5 rounded-full" />
                            <Skeleton className="h-3 w-20" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export function TopFeedsSkeleton() {
    return (
        <section className="mb-12">
            <div className="mb-4 flex items-center gap-2 border-b border-border pb-2">
                <Skeleton className="h-4 w-4" />
                <Skeleton className="h-4 w-24" />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="flex flex-col border border-border bg-card">
                        {/* Fake Image */}
                        <Skeleton className="h-40 w-full border-b border-border" />
                        <div className="flex flex-1 flex-col p-5">
                            {/* Fake Title */}
                            <Skeleton className="mb-2 h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                            {/* Fake Footer */}
                            <div className="mt-auto flex items-center gap-2 pt-4">
                                <Skeleton className="h-1.5 w-1.5 rounded-full" />
                                <Skeleton className="h-3 w-20" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}


export function ArticleContentSkeleton() {
    return (
        <div className="flex flex-col gap-6">
            {/* Fake Text Block 1 */}
            <div className="flex flex-col gap-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
            </div>

            {/* Fake Image Block */}
            <div className="my-4 border border-border bg-card p-0">
                <Skeleton className="h-72 w-full" />
            </div>

            {/* Fake Text Block 2 */}
            <div className="flex flex-col gap-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </div>

            {/* Fake List Block */}
            <div className="flex flex-col gap-3 border-l-2 border-primary/30 pl-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
            </div>

            {/* Fake Text Block 3 */}
            <div className="flex flex-col gap-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
            </div>
        </div>
    );
}