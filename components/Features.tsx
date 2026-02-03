import { Camera, Wand2, Receipt, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: Camera,
        title: "Smart Scanning",
        description: "Auto-crop, straighten, and enhance receipt images. We score clarity and completeness instantly."
    },
    {
        icon: Wand2,
        title: "AI Categorization",
        description: "Google Gemini AI understands your spending habits, auto-sorting categories and matching payment accounts."
    },
    {
        icon: Receipt,
        title: "Supplier Intelligence",
        description: "Captures tax IDs, addresses, and builds supplier profiles automatically from just a photo."
    },
    {
        icon: ShieldCheck,
        title: "Bank-Grade Security",
        description: "Row Level Security (RLS) ensures your 'Space' is private. Data is encrypted and isolated."
    }
];

export default function Features() {
    return (
        <section id="features" className="py-24 bg-gray-50/50 dark:bg-black/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white">Why <span className="font-poppins font-bold">Vouchap</span>?</h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-balance">
                        Experience the future of bookkeeping with features designed to save you hours every month.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
