import { ArticleSheet } from "@/components/news/article-sheet";
import { Writeupheet } from "@/components/writeup/writeup-sheet";
import { Container } from "@/components/shared/container";
import Navbar from "@/components/shared/navbar";
import { Sidebar } from "@/components/shared/sidebar";
import { getCategoryCounts } from "@/db/shared/data";
import { VideoSheet } from "@/components/video/video-sheet";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    const counts = await getCategoryCounts();
    return (
        <Container className="flex h-dvh w-full flex-col overflow-hidden bg-background">
            <Navbar />

            <div className="flex flex-1 pb-2 overflow-hidden">
                <Sidebar counts={counts} />

                <main className="flex-1 overflow-y-auto py-4 md:pl-4">
                    <div className="flex-1 px-2 md:px-4">
                        {children}
                    </div>
                    <ArticleSheet />
                    <Writeupheet/>
                    <VideoSheet/>
                </main>
            </div>

        </Container>
    );
}