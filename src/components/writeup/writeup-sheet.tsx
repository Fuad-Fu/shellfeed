"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Suspense, useEffect } from "react"; // <-- Import useEffect
import { useQuery } from "@tanstack/react-query";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import { WriteupReader } from "./writeup-reader";
import { ArticleContentSkeleton } from "../shared/feed-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { useUserStateStore } from "@/stores/user-state-store"; // <-- Import Zustand store

const fetchWriteup = async (id: string) => {
    const res = await fetch(`/api/writeup/${id}`);
    if (!res.ok) throw new Error("Network response was not ok");
    return res.json();
};

function SheetLogic() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const writeupId = searchParams.get("wid");
    const isOpen = !!writeupId;

    const { data: writeup, isLoading, isError } = useQuery({
        queryKey: ["writeup", writeupId],
        queryFn: () => fetchWriteup(writeupId!),
        enabled: isOpen,
    });

    // 1. Get markAsRead and hydration status from Zustand
    const markAsRead = useUserStateStore((state) => state.markAsRead);
    const hasHydrated = useUserStateStore((state) => state._hasHydrated);

    // 2. Auto-mark as read when the writeup data loads
    useEffect(() => {
        if (hasHydrated && writeup) {
            markAsRead(writeup.id);
        }
    }, [hasHydrated, writeup, markAsRead]);

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            const params = new URLSearchParams(searchParams.toString());
            params.delete("wid");
            const queryString = params.toString();
            const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
            router.replace(newUrl, { scroll: false });
        }
    };

    return (
        <Sheet open={isOpen} onOpenChange={handleOpenChange}>
            <SheetContent
                side="right"
                className="w-full! md:max-w-5xl! overflow-y-auto border-l border-border bg-background p-0 inset-y-0 right-0! sm:right-10! lg:right-[calc((100vw-1200px)/2+40px)]! 2xl:right-[calc((100vw-1440px)/2+40px)]!"
            >
                {isLoading ? (
                    <div className="flex flex-col">
                        <div className="p-6 text-left border-b border-border">
                            <Skeleton className="h-3 w-24 mb-3" />
                            <Skeleton className="h-6 w-full mb-2" />
                            <Skeleton className="h-6 w-3/4 mb-4" />
                            <Skeleton className="h-3 w-32" />
                        </div>
                        <div className="p-6">
                            <ArticleContentSkeleton />
                        </div>
                    </div>
                ) : isError ? (
                    <div className="p-8 text-sm text-destructive">Error loading writeup. Check console.</div>
                ) : writeup ? (
                    <>
                        <SheetHeader className="p-6 text-left border-b border-border">
                            <SheetDescription className="flex items-center gap-2 text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                                <span className="h-1.5 w-1.5 bg-primary" />
                                {writeup.pub_date}
                            </SheetDescription>
                            <SheetTitle className="text-2xl font-bold leading-tight tracking-tight">
                                {writeup.title}
                            </SheetTitle>
                            <a
                                href={writeup.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex w-fit items-center gap-1.5 text-xs text-primary hover:underline mt-2"
                            >
                                View Original Source <ExternalLink className="h-3 w-3" />
                            </a>
                        </SheetHeader>

                        <div className="p-6">
                            {writeup.cover_image && <div className="my-4 border border-border bg-card">
                                <Image
                                    src={writeup.cover_image}
                                    alt={"image"}
                                    width={1000} // Arbitrary base width
                                    height={500} // Arbitrary base height to maintain aspect ratio
                                    sizes="(max-width: 768px) 100vw, 768px" // Sheet is capped at 768px (3xl)
                                    style={{ width: "100%", height: "auto" }} // Override the arbitrary dimensions
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>}
                            <WriteupReader content={writeup.content_block} />
                        </div>
                    </>
                ) : null}
            </SheetContent>
        </Sheet>
    );
}

export function Writeupheet() {
    return (
        <Suspense fallback={null}>
            <SheetLogic />
        </Suspense>
    );
}