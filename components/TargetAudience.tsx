const audiences = [
    {
        title: "New Immigrants",
        desc: "Start your financial journey right. Track every expense to build credit and manage your new life budget."
    },
    {
        title: "Startups & Founders",
        desc: "Early-stage companies need clear records. Strictly separate personal and business expenses to be audit-ready from Day 1."
    },
    {
        title: "Self-Employed",
        desc: "Maximize tax deductions by never losing a receipt. Separate personal and business expenses with Spaces."
    },
    {
        title: "Bookkeeping Firms",
        desc: "A tool your clients will actually use. Collect clean, digital records and export easily."
    }
];

export default function TargetAudience() {
    return (
        <section id="audience" className="py-24 relative overflow-hidden bg-white dark:bg-transparent">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-purple-600/10 dark:bg-purple-600/20 blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                    <span className="text-[#7C3AED] font-bold tracking-wider uppercase text-sm">Who is <span className="font-poppins font-bold">Portalflow</span> for?</span>
                    <h2 className="text-4xl lg:text-5xl font-bold font-heading mt-2 text-gray-900 dark:text-white text-balance">Built for the Ambitious</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    {audiences.map((item, i) => (
                        <div key={i} className="flex items-start space-x-4 p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-[#7C3AED]/30 dark:hover:border-[#7C3AED]/30 transition-colors group">
                            <div className="text-4xl font-bold text-gray-200 dark:text-white/10 group-hover:text-[#7C3AED]/20 transition-colors">0{i + 1}</div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-balance">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
