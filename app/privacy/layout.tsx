import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-black">
            <Navbar />
            <main className="flex-grow pt-24 pb-20 px-6">
                <div className="max-w-4xl mx-auto prose dark:prose-invert prose-blue max-w-none">
                    {children}
                </div>
            </main>
            <Footer />
        </div>
    );
}
