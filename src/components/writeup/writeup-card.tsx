import Link from "next/link";
import Image from "next/image";
import { type WriteupCardType } from "@/db/writeup/data";

interface WriteupCardProps {
    writeup: WriteupCardType;
    index: number;
    query?: string;
    basePath?: string; 
}

export function WriteupCard({ writeup, index, query, basePath = "/" }: WriteupCardProps) {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    params.set("wid", writeup.id);

    const href = `${basePath}?${params.toString()}`;

    return (
        <Link
            href={href}
            scroll={false}
            className="group flex flex-col border border-border bg-card transition-all hover:border-primary/50 hover:bg-card-hover"
        >
            <div className="relative h-40 w-full overflow-hidden border-b border-border bg-muted/20">
                {writeup.cover_image ? (
                    <Image
                        src={writeup.cover_image}
                        alt={writeup.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                        unoptimized
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center">
                        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">No Image</span>
                    </div>
                )}
                <div className="absolute left-0 top-0 z-10 bg-background/80 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 text-base tracking-tighter font-sans leading-snug text-foreground transition-colors group-hover:text-primary">
                    {writeup.title}
                </h3>
                <div className="mt-auto flex items-center gap-2 pt-4 text-[0.65rem] uppercase tracking-wide text-dim">
                    <span className="h-1.5 w-1.5 bg-primary" />
                    {writeup.score.toFixed(1)}
                </div>
            </div>
        </Link>
    );
}