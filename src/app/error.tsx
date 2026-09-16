"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
            <div className="border-2 border-destructive bg-card p-8 shadow-[6px_6px_0px_0px_#1a1a1a]">
                <div className="flex flex-col items-center gap-4">
                    <AlertTriangle className="h-12 w-12 text-destructive" strokeWidth={1.5} />
                    <h2 className="text-xl font-extrabold uppercase tracking-tight text-foreground">
                        SYSTEM_FAILURE
                    </h2>
                    <p className="max-w-md text-sm text-dim">
                        Failed to fetch intelligence data from the pipeline. Please try again.
                    </p>
                    <button
                        onClick={() => reset()}
                        className="mt-4 border-2 border-primary bg-primary/10 px-6 py-2 text-xs font-bold uppercase tracking-widest text-primary shadow-[3px_3px_0px_0px_#1a1a1a] transition-all hover:bg-primary hover:text-black"
                    >
                        Retry Connection
                    </button>
                </div>
            </div>
        </div>
    );
}