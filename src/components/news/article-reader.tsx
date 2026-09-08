import { ContentBlock } from "@/lib/types";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function ArticleReader({ content }: { content: ContentBlock[] }) {
    return (
        <div className="flex flex-col gap-6">
            {content.map((block, index) => {
                switch (block.type) {
                    case "text":
                        return (
                            <p
                                key={index}
                                className="text-sm leading-relaxed text-foreground/90 md:text-base"
                            >
                                {block.content}
                            </p>
                        );
                    case "image":
                        return (
                            <div key={index} className="my-4 border border-border bg-card overflow-hidden">
                                <Image
                                    src={block.src}
                                    alt={block.alt || "Article image"}
                                    width={1000} // Arbitrary base width
                                    height={500} // Arbitrary base height to maintain aspect ratio
                                    sizes="(max-width: 768px) 100vw, 768px" // Sheet is capped at 768px (3xl)
                                    style={{ width: "100%", height: "auto" }} // Override the arbitrary dimensions
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                        );
                    case "list":
                        return (
                            <ul key={index} className="flex flex-col gap-3 border-l-2 border-primary/30 pl-4">
                                {block.items.map((item, i) => (
                                    <li
                                        key={i}
                                        className="text-sm leading-relaxed text-foreground/90 md:text-base"
                                    >
                                        <span className="text-primary">› </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        );
                    default:
                        return null;
                }
            })}
        </div>
    );
}