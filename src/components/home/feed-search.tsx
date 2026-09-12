"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDebouncedCallback } from "use-debounce";
import { useState } from "react";

export function FeedSearch() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [input, setInput] = useState(searchParams.get("q") || "");

    const handleSearch = useDebouncedCallback((term: string) => {
        const params = new URLSearchParams(searchParams.toString())

        if (term) {
            params.set("q", term)
        } else {
            params.delete("q")
        }

        router.replace(`${pathname}?${params.toString()}`, { scroll: false })
    }, 200)

    return (
        <div className="relative">
            <Input
                type="text"
                placeholder="$ Filter feed..."
                onChange={(e) => {
                    setInput(e.target.value)
                    handleSearch(e.target.value)
                }}
                value={input}
                className="h-9 border-border bg-background text-xs px-3 py-2 transition-colors focus-within:shadow-[2px_2px_0px_0px_#00ff88] shadow-[2px_2px_0px_0px_#1a1a1a]"
            />
        </div>
    );
}