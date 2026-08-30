import Link from "next/link";
import { Terminal } from "lucide-react";

export function Footer() {
    return (
        <footer className="mt-auto border-t border-border py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-primary" />
                <span>
                    <span className="text-dim">$</span> shellfeed --status:{" "}
                    <span className="text-primary">operational</span>
                </span>
            </div>

            <div className="flex items-center gap-6">
                <span>v0.1.0</span>
                <Link href="/about" className="hover:text-foreground transition-colors uppercase tracking-wide">
                    About
                </Link>
                <Link href="https://github.com" target="_blank" className="flex items-center gap-1.5 hover:text-foreground transition-colors uppercase tracking-wide">
                    GitHub
                </Link>
            </div>
        </footer>
    );
}