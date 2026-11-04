import { Camera, ClipboardList, ShieldCheck, Building2, User, Merge } from 'lucide-react';

const features = [
    {
        icon: User,
        title: "For Clients: AI Bookkeeping on Autopilot",
        description: "Effortlessly record daily income and expenses. Snap a photo of a receipt, and our AI will automatically extract categories, tax IDs, and match payment accounts."
    },
    {
        icon: Building2,
        title: "For Firms: Intelligent Client CRM",
        description: "A centralized dashboard to manage your clients, track service orders, organize custom tags, and set up automated follow-up records."
    },
    {
        icon: Merge,
        title: "Seamless Collaboration",
        description: "Firms use templates to create service orders, which clients review and accept. This instantly spins up a shared tax-filing project connecting both parties."
    },
    {
        icon: ClipboardList,
        title: "Shared To-Do Lists",
        description: "No more endless email chains. Both Firm and Client get a clear list of pending tasks, making document submission and review completely transparent."
    },
    {
        icon: ShieldCheck,
        title: "Secure Document Portal",
        description: "Clients can securely upload sensitive tax documents directly through the app, ensuring compliance and peace of mind over raw email attachments."
    },
    {
        icon: Camera,
        title: "Mobile & Web Sync",
        description: "Clients enjoy a fully-optimized mobile app for on-the-go scanning, while Firms leverage a robust web portal for heavy-duty order processing and CRM."
    }
];

export default function Features() {
    return (
        <section id="features" className="py-24 bg-gray-50/50 dark:bg-black/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white">Built for <span className="font-poppins font-bold text-[#7C3AED]">Synergy</span></h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-balance">
                        Receiptap bridges the gap between tax professionals and their clients. Finally, a single platform designed to serve both sides of the tax season equation.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((f, i) => (
                        <div key={i} className="group p-8 rounded-3xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-[#7C3AED]/50 dark:hover:border-[#7C3AED]/50 hover:shadow-xl dark:hover:shadow-none transition-all duration-300">
                            <div className="w-12 h-12 bg-[#7C3AED]/10 dark:bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 text-[#7C3AED] dark:text-blue-400 group-hover:scale-110 transition-transform">
                                <f.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white text-balance">{f.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed text-balance">
                                {f.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
