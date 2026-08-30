import Link from "next/link";
import { TerminalSquare } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">
            <TerminalSquare className="h-10 w-10 text-destructive mb-4" />
            <h1 className="text-2xl font-bold tracking-tight mb-2">
                <span className="text-primary">$</span> error 404: connection terminated
            </h1>
            <p className="text-sm text-dim mb-6">
                The route or article you are looking for does not exist in the feed.
            </p>
            <Link
                href="/"
                className="border border-border px-4 py-2 text-xs uppercase tracking-widest text-foreground transition-colors hover:border-primary hover:text-primary"
            >
                Return to Shellfeed
            </Link>
        </div>
    );
}