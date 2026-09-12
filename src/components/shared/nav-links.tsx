"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function NavLinks() {
    const pathname = usePathname();

    return (
        <div className="hidden md:flex items-center gap-6 text-sm font-mono uppercase tracking-widest text-dim">
            <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                    "group flex items-center gap-2 border-2 border-border bg-card px-10 py-1.5 text-sm font-bold uppercase tracking-widest ",
                    pathname === "/about"
                        ? "text-primary border-primary shadow-[2px_2px_0px_0px_#00ff88]"
                        : "text-dim hover:border-primary hover:text-primary transition-all shadow-[2px_2px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#00ff88]"
                )}>

                About
            </Link>


            <Link
                className="flex items-center gap-2 py-1.5 text-sm font-bold uppercase tracking-widest text-dim hover:text-primary transition-color"
                href="https://github.com/Fuad-fu/"
                target="_blank" rel="noopener noreferrer"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentcolor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37.0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44.0 0020 4.77 5.07 5.07.0 0019.91 1S18.73.65 16 2.48a13.38 13.38.0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07.0 005 4.77 5.44 5.44.0 003.5 8.55c0 5.42 3.3 6.61 6.44 7A3.37 3.37.0 009 18.13V22"></path>
                </svg>
            </Link>
        </div>
    );
}