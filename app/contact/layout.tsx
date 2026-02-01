import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-black">
            <Navbar />
            <main className="flex-grow pt-24 pb-20 px-6">
                {children}
            </main>
            <Footer />
        </div>
    );
}
