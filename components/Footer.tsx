import Link from 'next/link';
import SocialLinks from './SocialLinks';

const AIMLINK_MARKETING_URL = process.env.NEXT_PUBLIC_AIMLINK_MARKETING_URL ?? 'https://aim.link';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-black py-12 border-t border-gray-200 dark:border-white/10 text-center md:text-left">
            <div className="max-w-7xl mx-auto px-6">
                <a
                    href={AIMLINK_MARKETING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mb-10 block rounded-2xl border border-violet-200/90 bg-gradient-to-br from-violet-50 via-white to-white p-5 shadow-[0_12px_40px_rgba(124,58,237,0.12)] transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-[0_16px_48px_rgba(124,58,237,0.18)] dark:border-violet-500/35 dark:from-violet-950/50 dark:via-black dark:to-black dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)] dark:hover:border-violet-400/50"
                >
                    <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
                        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                            <img
                                src="/partner-aimlink.png"
                                alt="aim.link"
                                className="h-10 w-auto shrink-0 object-contain dark:brightness-110"
                            />
                            <div className="max-w-xl">
                                <div className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#7C3AED] dark:text-violet-300">
                                    Built on aim.link
                                </div>
                                <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                                    Vouchap is a vertical application on the aim.link collaboration platform—projects, tasks, and team work in one foundation.
                                </p>
                            </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#7C3AED] transition group-hover:gap-2 dark:text-violet-300">
                            Explore aim.link
                            <span aria-hidden className="text-base">
                                →
                            </span>
                        </span>
                    </div>
                </a>

                <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <div className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">Vouchap</div>
                    <p className="text-sm text-gray-500 mt-2">© 2026 Adaven Consulting Inc. All rights reserved.</p>
                </div>
                <div className="flex space-x-6 text-gray-500 dark:text-gray-400 items-center">
                    <SocialLinks />
                    <div className="flex space-x-6">
                        <Link href="/help" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Help</Link>
                        <Link href="/privacy" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Privacy</Link>
                        <Link href="/terms" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Terms</Link>
                        <Link href="/contact" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Contact</Link>
                    </div>
                </div>
            </div>
            </div>
        </footer>
    );
}
