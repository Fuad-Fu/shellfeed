import { Suspense } from "react";
import Hero from "@/components/shared/hero";
import { TopFeeds } from "@/components/home/top-feeds";
import { TopFeedsSkeleton } from "@/components/shared/feed-skeleton";

export const revalidate = 300;

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q || "";

  return (
    <div className="flex flex-col">
      <Hero/>
      <Suspense fallback={<TopFeedsSkeleton />}>
        <TopFeeds query={query} />
      </Suspense>
    </div>
  );
}