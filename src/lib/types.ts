
export type CategoryCounts = {
    news: number;
    writeup: number;
    video: number;
};

export type ContentBlock =
    | { type: "text"; content: string }
    | { type: "image"; src: string; alt?: string }
    | { type: "list"; items: string[] };


export const NEWS_TAGS = [
    "Vulnerability",
    "AI Security",
    "Endpoint Security",
    "Web Security",
    "Malware",
    "Mobile Security",
    "Cyber Attack",
    "Phishing",
    "Cyber Espionage",
    "Cybercrime",
    "Network Security",
    "Threat Intelligence",
    "Blockchain",
    "Botnet",
    "Cloud Security",
    "DevSecOps",
    "Hardware Security",
    "IoT Security",
    "Social Engineering",
    "Supply Chain Attack",
    "Threat Detection",
    "Zero-Day"
] as const;


export type NewsTag = (typeof NEWS_TAGS)[number];



export const WRITEUP_TAGS = [
    "XSS",
    "SQLi",
    "Injection",
    "SSRF",
    "Access Control",
    "RCE",
    "Business Logic",
    "API Security",
    "Cloud/Container",
    "Mobile",
    "Active Directory",
    "Supply Chain",
    "AI/LLM Security",
    "Malware/RE",
    "OSINT",
    "Recon",
    "CTF/Walkthrough",
] as const;

export type WriteupTag = (typeof WRITEUP_TAGS)[number];



export const VIDEO_TAGS = [
    "Web Security",
    "Recon",
    "Live Hunting",
    "CTF",
    "Exploit Development",
    "Methodology",
    "AI/LLM Security",
    "Malware Analysis",
    "Reverse Engineering",
    "Mobile Security",
    "Network Security",
    "Hardware/IoT",
    "Web3 Security",
    "XSS",
    "SQLi",
    "Injection",
    "SSRF",
    "Access Control",
    "RCE",
] as const;

export type VideoTag = (typeof VIDEO_TAGS)[number];


export type FeedItem = {
    id: string;
    type: "news" | "writeup" | "video";
    title: string;
    url: string;
    image: string | null;
    date: string | null;
    score: number;
    description?: string | null;
    subtitle?: string | null;
    channel_title?: string | null;
    published_at?: string | null; // <-- Changed to string
    duration_seconds?: number | null;
};