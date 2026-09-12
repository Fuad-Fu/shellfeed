export default function Hero() {
    return (
        <section className="mt-4 relative overflow-hidden border-2 border-border p-5 md:p-12 mb-10 shadow-[4px_4px_0px_0px_#1a1a1a]">

            {/* Background Grid */}
            <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: "linear-gradient(to right, #222 1px, transparent 1px), linear-gradient(to bottom, #222 1px, transparent 1px)",
                    backgroundSize: "32px 32px"
                }}
            />
            
            <div className="relative z-10 flex flex-col gap-8 md:flex-row md:justify-between md:items-center">

                {/* 1. Left Content Block */}
                <div className="flex flex-col gap-6 items-start w-full md:w-auto">
                    

                    <h1
                        className="glitch text-2xl md:text-3xl max-w-lg font-sans font-bold leading-tight tracking-tight"
                        data-text="AI Powered Security Feed For Hackers"
                    >
                        AI Powered Security Feed  <span className="text-primary">For Hackers</span>
                    </h1>

                    <p className="text-sm md:text-base max-w-sm text-dim leading-relaxed">
                        AI curated feed of latest threat news, writeups and videos filtered by relevance and scored for impact.
                    </p>
                </div>

                <div className="w-full md:max-w-sm border-2 border-border bg-card shadow-[4px_4px_0px_0px_#1a1a1a]">
                    {/* Terminal Header */}
                    <div className="flex items-center gap-2 border-b-2 border-border bg-background/50 px-4 py-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-destructive"></span>
                        <span className="h-2.5 w-2.5 rounded-full bg-warning"></span>
                        <span className="h-2.5 w-2.5 rounded-full bg-primary"></span>
                        <span className="ml-auto text-[0.6rem] font-mono uppercase tracking-widest text-muted-foreground">
                            init.log
                        </span>
                    </div>

                    {/* Terminal Body */}
                    <div className="font-mono text-xs text-dim space-y-1.5 p-4">
                        <div className="flex items-center gap-2">
                            <span className="text-primary">$</span>
                            <span className="text-foreground">shellfeed init</span>
                        </div>
                        <div className="text-muted-foreground">
                            <span className="text-primary">›</span> scraping sources... <span className="text-foreground">[OK]</span>
                        </div>
                        <div className="text-muted-foreground">
                            <span className="text-primary">›</span> ai scoring enabled... <span className="text-foreground">[OK]</span>
                        </div>
                        <div className="flex items-center gap-2 pt-1">
                            <span className="text-primary">›</span>
                            <span className="text-foreground">system ready</span>
                            <span className="inline-block h-3.5 w-2 bg-primary align-middle animate-pulse" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}