import { TopFeedsSkeleton } from "@/components/feed/feed-skeleton";

export default function Loading() {
    return (
        <div className="flex flex-col">
            {/* Reserve space for the hero so it doesn't jump */}
            <div className="mb-10 h-50" />
            <TopFeedsSkeleton />
        </div>
    );
}