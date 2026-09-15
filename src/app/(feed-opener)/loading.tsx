export default function Loading() {
    return (
        <div className="flex min-h-[60vh] w-full items-center justify-center px-4">
            {/* Neubrutalist Loading Box */}
            <div className="flex flex-col items-center gap-4 border-2 border-border bg-card p-8 shadow-[6px_6px_0px_0px_#1a1a1a]">

                {/* Terminal Status Text */}
                <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-primary"></span>
                    </span>
                    <span className="font-mono text-sm font-bold uppercase tracking-widest text-primary">
                            Fetching FEED
                    </span>
                </div>

                {/* Bouncing Dots */}
                <div className="flex gap-2 pt-2">
                    <span className="h-2 w-2 animate-bounce bg-primary [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 animate-bounce bg-primary [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 animate-bounce bg-primary"></span>
                </div>

            </div>
        </div>
    );
}