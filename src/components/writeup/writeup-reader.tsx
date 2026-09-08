import ReactMarkdown from "react-markdown";
import type React from "react";
import { Highlight, themes } from "prism-react-renderer";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

type WriteupBlock =
    | { type: "heading"; level: number; content: string }
    | { type: "paragraph"; content: string }
    | { type: "quote"; content: string }
    | { type: "code"; content: string; language: string }
    | { type: "list"; items: string[]; ordered: boolean }
    | { type: "image"; src: string; alt: string };

export function WriteupReader({ content }: { content: WriteupBlock[] }) {
    return (
        <div className="flex flex-col gap-6">
            {content.map((block, index) => {
                switch (block.type) {
                    case "heading":
                        const headingLevels: Record<number, React.ElementType> = {
                            1: "h1",
                            2: "h2",
                            3: "h3",
                            4: "h4",
                            5: "h5",
                            6: "h6",
                        };

                        const HeadingTag = headingLevels[block.level] || "h3";

                        return (
                            <HeadingTag
                                key={index}
                                className="text-xl font-bold tracking-tight text-foreground mt-4 mb-2"
                            >
                                {block.content}
                            </HeadingTag>
                        );

                    case "paragraph":
                        return (
                            <div key={index} className="text-sm leading-relaxed text-foreground/90 md:text-base">
                                {/* Use ReactMarkdown to parse **bold** and [links](url) */}
                                <ReactMarkdown
                                    components={{
                                        a: ({ node, ...props }) => (
                                            <a
                                                className="text-primary underline transition-colors inline-flex items-center gap-1"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                {...props}
                                            >
                                                {props.children}
                                                <ExternalLink className="h-3 w-3" />
                                            </a>
                                        ),
                                        strong: ({ node, ...props }) => <strong className="font-bold text-foreground" {...props} />,
                                    }}
                                >
                                    {block.content}
                                </ReactMarkdown>
                            </div>
                        );

                    case "quote":
                        return (
                            <blockquote
                                key={index}
                                className="border-l-2 border-primary/40 pl-4 py-2 text-sm text-dim italic"
                            >
                                <ReactMarkdown>{block.content}</ReactMarkdown>
                            </blockquote>
                        );

                    case "code":
                        return (
                            <div key={index} className="my-4 border border-border bg-[#1e1e1e] overflow-hidden">
                                {/* Fake Mac/Terminal dots for style */}
                                <div className="flex items-center gap-1.5 border-b border-border bg-black/30 px-4 py-2">
                                    <span className="h-2.5 w-2.5 rounded-full bg-destructive/80"></span>
                                    <span className="h-2.5 w-2.5 rounded-full bg-warning/80"></span>
                                    <span className="h-2.5 w-2.5 rounded-full bg-primary/80"></span>
                                    {block.language && (
                                        <span className="ml-auto text-[0.6rem] uppercase tracking-widest text-muted-foreground">
                                            {block.language}
                                        </span>
                                    )}
                                </div>

                                {/* Prism Highlight Component */}
                                <Highlight
                                    theme={themes.vsDark}
                                    code={block.content}
                                    language={block.language || "bash"}
                                >
                                    {({ className, style, tokens, getLineProps, getTokenProps }) => (
                                        <pre className={`${className} p-4 overflow-x-auto text-xs`} style={{ ...style, background: "transparent" }}>
                                            {tokens.map((line, i) => {
                                                // 1. Get line props, but ignore the key inside it
                                                const lineProps = getLineProps({ line });
                                                return (
                                                    // 2. Use the loop index 'i' for the key directly
                                                    <div key={i} {...lineProps} className="table-row">
                                                        <span className="table-cell pr-4 text-right select-none text-muted-foreground/50">
                                                            {i + 1}
                                                        </span>
                                                        <span className="table-cell">
                                                            {line.map((token, key) => {
                                                                // 3. Get token props, ignoring the key inside it
                                                                const tokenProps = getTokenProps({ token });
                                                                return (
                                                                    // 4. Use the loop index 'key' for the key directly
                                                                    <span key={key} {...tokenProps} />
                                                                );
                                                            })}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </pre>
                                    )}
                                </Highlight>
                            </div>
                        );

                    case "list":
                        // Render <ol> if ordered is true, else <ul>
                        const ListTag = block.ordered ? "ol" : "ul";
                        return (
                            <ListTag
                                key={index}
                                className={`flex flex-col gap-2 pl-6 text-sm text-foreground/90 md:text-base ${block.ordered ? "list-decimal" : "list-disc"}`}
                            >
                                {block.items.map((item, i) => (
                                    <li key={i}>
                                        <ReactMarkdown
                                            components={{
                                                a: ({ node, ...props }) => (
                                                    <a
                                                        className="text-primary underline transition-colors inline-flex items-center gap-1"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        {...props}
                                                    >
                                                        {props.children}
                                                        <ExternalLink className="h-3 w-3" />
                                                    </a>
                                                ),
                                                strong: ({ node, ...props }) => <strong className="font-semibold text-foreground" {...props} />,
                                                em: ({ node, ...props }) => <em className="text-dim italic" {...props} />,
                                            }}
                                        >
                                            {item}
                                        </ReactMarkdown>

                                    </li>
                                ))}

                            </ListTag>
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

                    default:
                        return null;
                }
            })}
        </div>
    );
}