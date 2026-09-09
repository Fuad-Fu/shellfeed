import { Container } from "@/components/shared/container";
import Navbar from "@/components/shared/navbar";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ImmersiveLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    return (
        <Container className="flex h-dvh w-full flex-col overflow-hidden bg-background">
            <Navbar />
            <Link
                href="/video"
                className="mt-5 flex w-fit items-center gap-2 text-xs uppercase tracking-widest text-dim transition-colors hover:text-primary"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Videos
            </Link>

            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                {children}
            </main>

        </Container >
    );
}