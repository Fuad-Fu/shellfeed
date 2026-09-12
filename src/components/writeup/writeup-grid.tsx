import { getWriteupFeed } from "@/db/writeup/data";
import { WriteupCard } from "@/components/writeup/writeup-card";

export async function WriteupGrid({ query, tag }: { query: string; tag: string }) {
    const writeups = await getWriteupFeed(query, tag, 50);

    if (writeups.length === 0) {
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

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {writeups.map((writeup, index) => (
                <WriteupCard
                    key={writeup.id}
                    writeup={writeup}
                    index={index}
                    query={query}
                    basePath="/writeup"
                />
            ))}
        </div>
    );
}