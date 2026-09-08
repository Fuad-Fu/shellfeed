import { getWriteupFeed } from "@/db/writeup/data";
import { WriteupCard } from "@/components/writeup/writeup-card";

export const revalidate = 300;

export default async function WriteupsPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q } = await searchParams;
    const query = q || "";

    const writeups = await getWriteupFeed(query, 50);

    return (
        <div className="flex flex-col">
            <div className="mb-6 flex items-center gap-2 border-b border-border pb-2">
                <h1 className="text-xl font-bold uppercase tracking-tight text-foreground">
                    <span className="text-primary">~/</span> writeups
                </h1>
                <span className="ml-auto text-xs text-muted-foreground">
                    {writeups.length} writeups
                </span>
            </div>

            {writeups.length > 0 ? (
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
            ) : (
                <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                    {query ? (
                        <span>No writeup found matching "{query}".</span>
                    ) : (
                        <span>No writeup found.</span>
                    )}
                </div>
            )}
        </div>
    );
}