import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const PLATFORM_BASE = (process.env.NEXT_PUBLIC_WEB_APP_URL || "https://platform.vouchap.com").replace(/\/$/, "");
const SIGNUP_PATH = process.env.NEXT_PUBLIC_WEB_SIGNUP_PATH || "/register";
const SIGNUP_URL = `${PLATFORM_BASE}${SIGNUP_PATH}`;

export default function Roadmap() {
    return (
        <section id="roadmap" className="py-24 bg-gray-50 dark:bg-blue-900/10 border-y border-gray-200 dark:border-white/5">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Roadmap for Tax Teams</h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-10">
                    We are focusing our roadmap on deeper workflows for accounting firms and their clients.
                </p>

                <div className="bg-white dark:bg-gradient-to-r dark:from-green-900/40 dark:to-green-600/10 border border-green-500/20 dark:border-green-500/30 p-8 rounded-3xl backdrop-blur-sm relative overflow-hidden shadow-lg dark:shadow-none">
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-left">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Deeper Firm CRM & Tax-Filing Flows</h3>
                            <p className="text-green-600 dark:text-green-300 font-medium">
                                Coming soon: richer firm-side client timelines, automation for recurring tax seasons, and more guided client checklists.
                            </p>
                        </div>
                        <Link
                            href={SIGNUP_URL}
                            className="bg-green-500 text-white dark:text-black font-bold px-6 py-3 rounded-full flex items-center shadow-lg shadow-green-500/30 dark:shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-green-500/50 transition-shadow"
                        >
                            Join the waitlist <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </div>

                    {/* Decorative */}
                    <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-green-500/10 dark:bg-green-500/20 blur-[80px]" />
                </div>
            </div>
        </section>
    );
}
