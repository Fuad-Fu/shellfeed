import { TopFeeds } from "@/components/home/top-feeds";
import Hero from "@/components/shared/hero";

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
      <Hero />
      <TopFeeds query={query} />
    </div>
  );
}