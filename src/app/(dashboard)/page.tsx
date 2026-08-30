import { Suspense } from "react";
import Hero from "@/components/feed/Hero";
import { TopFeeds } from "@/components/feed/top-feeds";
import { TopFeedsSkeleton } from "@/components/feed/feed-skeleton";
import { getTopFeeds, searchArticles } from "@/lib/queries"; // <-- Import DB query

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q || "";

  const data = query ? await searchArticles(query) : await getTopFeeds();

  return (
    <div className="flex flex-col">
      <Hero/>
      <Suspense fallback={<TopFeedsSkeleton />}>
        <TopFeeds articles={data} query={query} />
      </Suspense>
    </div>
  );
}