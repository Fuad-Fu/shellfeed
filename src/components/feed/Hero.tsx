export default function Hero() {
    return (
        <section className="relative overflow-hidden border border-border p-5 md:py-12 mb-10">

            <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: "linear-gradient(to right, #222 1px, transparent 1px), linear-gradient(to bottom, #222 1px, transparent 1px)",
                    backgroundSize: "32px 32px"
                }}
            />
            <div className="absolute top-[-40%] right-[-10%] h-70 w-70 md:h-200 md:w-200 rounded-full bg-primary/6 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col gap-6 items-start">

                <h1
                    className="glitch text-xl font-sans md:text-3xl font-bold leading-tight tracking-tight"
                    data-text="Security served at the speed of zero-days"
                >
                    Security served at the <span className="text-primary">speed of zero-days</span>
                </h1>


                <p className="text-sm text-dim leading-relaxed">
                    AI-curated feed of CVE exploits, writeups, threat news, and videos — filtered by relevance and scored for impact.
                </p>

                <div className="font-mono text-xs text-dim space-y-1.5 border-l-2 border-border pl-4">
                    <div className="flex items-center gap-2">
                        <span className="text-primary">$</span>
                        <span className="text-foreground">shellfeed init</span>
                    </div>
                    <div className="text-muted-foreground">
                        <span className="text-primary">›</span> scraping sources...
                    </div>
                    <div className="text-muted-foreground">
                        <span className="text-primary">›</span> ai scoring enabled...
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                        <span className="text-primary">›</span>
                        <span className="text-foreground">system ready</span>
                        <span className="inline-block h-3.5 w-2 bg-primary align-middle animate-pulse" />
                    </div>
                </div>

            </div>
        </section>
    );
}