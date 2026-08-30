// Add this above the Article interface
export type ContentBlock =
    | { type: "text"; content: string }
    | { type: "image"; src: string; alt?: string }
    | { type: "list"; items: string[] };

export interface Article {
    id: string;
    title: string;
    url: string;
    image_url: string ;
    description: string;
    date: string;
    source: string;
    is_cve: boolean;
    category: "writeups" | "news" | "videos";
    tags: string[];
    ai_score?: number;
    content: ContentBlock[]; // <-- Add this line
}


export type CategorySlug = "cves" | "writeups" | "news" | "videos";

export interface CategoryCount {
    slug: CategorySlug;
    label: string;
    icon: string;
    count: number;
}