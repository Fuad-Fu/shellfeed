"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { SidebarContent } from "./sidebar";
import { Button } from "@/components/ui/button";
import { CategoryCounts } from "@/lib/types";

interface MobileSidebarProps{
    counts: CategoryCounts;
}
export function MobileSidebar({counts}: MobileSidebarProps) {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
                render={
                    <Button variant="ghost" size="icon" className="md:hidden p-0 h-8 w-8 border border-primary shadow-[2px_2px_0px_0px_#00ff88]" />
                }
            >
                <Menu className="h-5 w-5 text-foreground" />
            </SheetTrigger>

            <SheetContent side="right" className="w-64 border-border bg-sidebar p-0">
                <SidebarContent counts={counts}  onClick={()=>setOpen(false)} />
            </SheetContent>
        </Sheet>
    );
}