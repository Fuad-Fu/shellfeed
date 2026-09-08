import Link from "next/link";
import { MobileSidebar } from "./mobile-sidebar";
import { NavLinks } from "./nav-links"; 
import { getCategoryCounts } from "@/db/shared/data";

export default async function Navbar() {
    const counts = await getCategoryCounts();

    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80 py-3 md:py-4">

            <Link href="/" className="flex items-center gap-2 text-[1.3rem] tracking-tight font-bold ">
                <span className="text-primary">$</span>
                <span>
                    Shell<span className="text-primary">feed</span>
                </span>
            </Link>
            <NavLinks />

            <MobileSidebar counts={counts} />
        </nav>
    );
}