import Link from "next/link";
import { MobileSidebar } from "./MobileSidebar";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80 py-3 md:py-4">
            
            <Link href="/" className="flex items-center gap-2 text-[1.3rem] tracking-tight font-bold ">
                <span className="text-primary">$</span>
                <span>
                    Shell<span className="text-primary">feed</span>
                </span>
            </Link>

            <div className="hidden md:flex items-center gap-6 text-sm font-mono uppercase tracking-widest text-dim">
                <Link href="/" className="transition-colors hover:text-foreground">
                    home
                </Link>
                <Link href="/about" className="transition-colors hover:text-foreground">
                    about
                </Link>
                <Link href="https://github.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
                    github
                </Link>
            </div>

            <MobileSidebar/>
        </nav>
    );
}