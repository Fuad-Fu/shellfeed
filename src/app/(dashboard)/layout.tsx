import { ArticleSheet } from "@/components/news/article-sheet";
import { Writeupheet } from "@/components/writeup/writeup-sheet";
import { Container } from "@/components/shared/container";
import Navbar from "@/components/shared/navbar";
import { Sidebar } from "@/components/shared/sidebar";


export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {


    return (
        <Container className="flex h-dvh w-full flex-col overflow-hidden bg-background">
            <Navbar />

            <div className="flex flex-1 pb-2 overflow-hidden">
                <Sidebar />

                <main className="flex-1 overflow-y-auto pb-4 md:pl-4">
                    <div className="flex-1 px-2 md:px-4">
                        {children}
                    </div>
                    <ArticleSheet />
                    <Writeupheet/>
                </main>
            </div>

        </Container>
    );
}