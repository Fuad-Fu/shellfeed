"use client";

import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

export type WriteupBlock =
    | { type: "heading"; level: number; content: string }
    | { type: "paragraph"; content: string }
    | { type: "quote"; content: string }
    | { type: "code"; content: string; language: string }
    | { type: "list"; items: string[]; ordered: boolean }
    | { type: "image"; src: string; alt: string };


const sharedMarkdownComponents = {
    a: ({ node, ...props }: any) => (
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
    strong: ({ node, ...props }: any) => <strong className="font-bold text-foreground" {...props} />,
    em: ({ node, ...props }: any) => <em className="text-dim italic" {...props} />,
};


function CodeBlock({ content, language }: { content: string; language: string }) {
    return (
        <div className="my-4 border border-border bg-[#1e1e1e] overflow-hidden">
            {/* Terminal Header */}
            <div className="flex items-center gap-1.5 border-b border-border bg-black/30 px-4 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/80"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-warning/80"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-primary/80"></span>
                {language && (
                    <span className="ml-auto text-[0.6rem] uppercase tracking-widest text-muted-foreground">
                        {language}
                    </span>
                )}
            </div>

            {/* The Clean Syntax Highlighter */}
            <SyntaxHighlighter
                language={language || "bash"}
                style={vscDarkPlus}
                customStyle={{
                    margin: 0,
                    padding: "1rem",
                    background: "transparent",
                    fontSize: "0.75rem",
                }}
                showLineNumbers
                lineNumberStyle={{ color: "#444444", paddingRight: "1rem", userSelect: "none" }}
            >
                {content}
            </SyntaxHighlighter>
        </div>
    );
}

// 3. Main Component
export function WriteupReader({ content }: { content: WriteupBlock[] }) {
    return (
        <div className="flex flex-col gap-6">
            {content.map((block, index) => {
                switch (block.type) {
                    case "heading":
                        const HeadingTag = `h${block.level}` as keyof React.JSX.IntrinsicElements;
                        return (
                            <HeadingTag
                                key={index}
                                className="text-lg font-bold font-sans tracking-tight text-foreground mt-4 mb-2"
                            >
                                {block.content}
                            </HeadingTag>
                        );

                    case "paragraph":
                        return (
                            <div key={index} className="text-base leading-relaxed text-foreground/90">
                                <ReactMarkdown components={sharedMarkdownComponents}>
                                    {block.content}
                                </ReactMarkdown>
                            </div>
                        );

                    case "quote":
                        return (
                            <blockquote
                                key={index}
                                className="border-l-2 border-primary/40 pl-4 py-2 text-base text-dim italic"
                            >
                                <ReactMarkdown components={sharedMarkdownComponents}>
                                    {block.content}
                                </ReactMarkdown>
                            </blockquote>
                        );

                    case "code":
                        return <CodeBlock key={index} content={block.content} language={block.language} />;

                    case "list":
                        const ListTag = block.ordered ? "ol" : "ul";
                        return (
                            <ListTag
                                key={index}
                                className={`flex flex-col gap-2 pl-6 text-base text-foreground/90 ${block.ordered ? "list-decimal" : "list-disc"}`}
                            >
                                {block.items.map((item, i) => (
                                    <li key={i}>
                                        <ReactMarkdown components={sharedMarkdownComponents}>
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
                                    width={1000}
                                    height={500}
                                    sizes="(max-width: 768px) 100vw, 768px"
                                    style={{ width: "100%", height: "auto" }}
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