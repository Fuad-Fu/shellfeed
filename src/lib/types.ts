
export type CategoryCounts = {
    news: number;
    writeup: number;
    cves: number;
    video: number;
};

export type ContentBlock =
    | { type: "text"; content: string }
    | { type: "image"; src: string; alt?: string }
    | { type: "list"; items: string[] };