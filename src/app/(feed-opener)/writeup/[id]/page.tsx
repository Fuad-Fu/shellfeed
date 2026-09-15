import { notFound } from "next/navigation";
import Link from "next/link";
import { getWriteupById } from "@/db/writeup/data";
import { WriteupBlock, WriteupReader } from "@/components/writeup/writeup-reader";
import { ReadTracker } from "@/components/writeup/read-tracker";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Image from "next/image";

export const dynamic = "force-dynamic";

const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return "N/A";
    try {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return dateStr;
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
        return dateStr;
    }
};

export default async function WriteupArticlePage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ from?: string }>;
}) {
    const { id } = await params;
    const { from } = await searchParams;

    const writeup = await getWriteupById(id);

    if (!writeup) {
        notFound();
    }

    const backHref = from || "/writeup";

    return (
        <div className="w-full">
            {/* Desktop Back Button */}
            <Link
                href={backHref}
                className="hidden md:flex fixed w-fit p-2 mt-4 ml-10 items-center gap-2 border border-border text-xs uppercase tracking-widest text-dim transition-colors hover:border-primary hover:text-primary shadow-[2px_2px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#00ff88]"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Feed
            </Link>

            <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-4 md:py-12">

                <ReadTracker id={writeup.id} />

                {/* Header */}
                <div className="flex flex-col gap-10 border-b-2 border-border pb-8">
                    <div className="flex items-center justify-between">
                        <div className="hidden md:flex items-center gap-3">
                            <span className="h-2 w-2 bg-primary animate-pulse" />
                            <span className="font-mono text-[0.65rem] uppercase tracking-widest text-dim">
                                {formatDate(writeup.pub_date)}
                            </span>
                        </div>

                        {/* Mobile Back Button */}
                        <Link
                            href={backHref}
                            className="md:hidden flex w-fit p-2 md:ml-10 items-center gap-2 border border-border text-xs uppercase tracking-widest text-dim transition-colors hover:border-primary hover:text-primary shadow-[2px_2px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#00ff88]"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Feed
                        </Link>

                        <a
                            href={writeup.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-fit items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mt-2"
                        >
                            original <ExternalLink className="h-3 w-3" />
                        </a>
                    </div>

                    <h1 className="text-lg md:text-2xl font-bold font-sans leading-relaxed tracking-tighter text-foreground">
                        {writeup.title}
                    </h1>
                </div>

                {/* Body */}
                <div className="pb-10">
                    {writeup.cover_image && <div className="mb-10 border border-border bg-card">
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
                    <WriteupReader content={writeup.content_block as unknown as WriteupBlock[]} />
                </div>
            </div>
        </div>
    );
}