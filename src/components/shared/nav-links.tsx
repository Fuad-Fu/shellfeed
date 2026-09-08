"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function NavLinks() {
    const pathname = usePathname();

    return (
        <div className="hidden md:flex items-center gap-6 text-sm font-mono uppercase tracking-widest text-dim">
            <Link
                href="/"
                className={cn(
                    "transition-colors hover:text-foreground",
                    pathname === "/" && "text-primary" // Active state
                )}
            >
                home
            </Link>
            <Link
                href="/about"
                className={cn(
                    "transition-colors hover:text-foreground",
                    pathname === "/about" && "text-primary" // Active state
                )}
            >
                about
            </Link>
            <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
            >
                github
            </Link>
        </div>
    );
}