import { ContentBlock } from "@/lib/types";
import Image from "next/image";

export function ArticleReader({ content }: { content: ContentBlock[] }) {
    return (
        <div className="flex flex-col gap-8">
            {content.map((block, index) => {
                switch (block.type) {
                    case "text":
                        return (
                            <p
                                key={index}
                                className="text-base leading-relaxed text-foreground/90"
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
                                    width={1000}
                                    height={500}
                                    sizes="(max-width: 768px) 100vw, 768px"
                                    style={{ width: "100%", height: "auto" }}
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                        );
                    case "list":
                        return (
                            <ul 
                                key={index} 
                                className="flex flex-col gap-2 pl-6 text-base text-foreground/90 list-disc"
                            >
                                {block.items.map((item, i) => (
                                    <li key={i}>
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