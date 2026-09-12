import { getWriteupFeed } from "@/db/writeup/data";
import { FeedLoader } from "@/components/shared/feed-loader";
import { WriteupCard } from "@/components/writeup/writeup-card";

export async function WriteupGrid({ query, tag }: { query: string; tag: string }) {
    const initialWriteups = await getWriteupFeed(query, tag, 7, 0);

    if (initialWriteups.length === 0) {
        return (
            <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                {query || tag ? (
                    <span>No writeups found matching your filters.</span>
                ) : (
                    <span>No writeups found.</span>
                )}
            </div>
        );
    }
    const fetchMoreWriteups = async (offset: number) => {
        "use server";
        return getWriteupFeed(query, tag, 4, offset);
    };

    return (
        <FeedLoader
            type="writeup"
            initialItems={initialWriteups}
            fetchMore={fetchMoreWriteups}
            query={query}
            basePath="/writeup"
        />
    );
}