import { unstable_cache } from "next/cache";
import { getNewsCount } from "../news/data";
import { getWriteupCount } from "../writeup/data";

export type CategoryCounts = {
    news: number;
    writeup: number;
    cves: number;
    videos: number;
};

export const getCategoryCounts = unstable_cache(
    async (): Promise<CategoryCounts> => {
        try {
            const [newsCount, writeupCount] = await Promise.all([
                getNewsCount(),
                getWriteupCount(),
            ]);

            return {
                news: newsCount,
                writeup: writeupCount,
                cves: 0,
                videos: 0,  
            };
        } catch (error) {
            console.error("Database Error (Category Counts):", error);
            return { news: 0, writeup: 0, cves: 0, videos: 0 };
        }
    },
    ["category-counts"],
    { revalidate: 300, tags: ["articles", "writeup"] }
);