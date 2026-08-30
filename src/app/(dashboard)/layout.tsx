import { ArticleSheet } from "@/components/feed/article-sheet";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/footer";
import Navbar from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { getCategoryCounts } from "@/lib/queries";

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
                </main>
            </div>

        </Container>
    );
}