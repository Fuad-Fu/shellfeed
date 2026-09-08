
export type CategoryCounts = {
    news: number;
    writeup: number;
    cves: number;
    videos: number;
};

export type ContentBlock =
    | { type: "text"; content: string }
    | { type: "image"; src: string; alt?: string }
    | { type: "list"; items: string[] };