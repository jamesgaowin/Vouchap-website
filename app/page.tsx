import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import FirmInviteHighlight from "@/components/FirmInviteHighlight";
import TaxPainSolutions from "@/components/TaxPainSolutions";
import TargetAudience from "@/components/TargetAudience";
import Roadmap from "@/components/Roadmap";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white selection:bg-[#7C3AED]/30 transition-colors">
            <Navbar />
            <Hero />
            <Features />
            <FirmInviteHighlight />
            <TaxPainSolutions />
            <TargetAudience />
            <Roadmap />

            {/* CTA Section */}
            <section className="py-32 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[#7C3AED]/5 dark:bg-blue-600/5 -z-10" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7C3AED]/10 dark:bg-blue-500/10 blur-[100px] rounded-full -z-10" />

                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-5xl lg:text-7xl font-bold font-heading mb-8 tracking-tight text-balance">
                        Ready to simplify your finances?
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 text-balance">
                        Join the thousands of smart founders who trust <span className="font-poppins font-bold">Vouchap</span>.
                    </p>
                    <Link href="/contact">
                        <button className="bg-black dark:bg-white text-white dark:text-black px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform shadow-[0_0_40px_rgba(124,58,237,0.2)] dark:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                            Get In Touch & Discuss Your Needs
                        </button>
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
