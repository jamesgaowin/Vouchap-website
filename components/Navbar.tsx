import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from './ThemeToggle';
import SocialLinks from './SocialLinks';
import { StoreDownloadBadges } from './StoreDownloadBadges';

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-black/60 backdrop-blur-lg border-b border-gray-200 dark:border-white/5 transition-colors">
            {/* Row ~76px: below original h-20, above over-tight h-14; logo stays at ~72px (150% size). */}
            <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between px-6">
                <Link href="/" className="flex items-center gap-3">
                    <Image
                        src="/logo.png?v=20260722e"
                        alt="Vouchap Logo"
                        width={96}
                        height={96}
                        className="h-[4.5rem] w-[4.5rem] shrink-0 object-contain object-center"
                        priority
                    />
                    <span className="text-2xl font-bold font-poppins tracking-tight text-gray-900 dark:text-white">
                        Vouchap
                    </span>
                </Link>

                <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600 dark:text-gray-300">
                    <Link href="/#features" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Product</Link>
                    <Link href="/#tax-pains" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Tax season pains</Link>
                    <Link href="/#roadmap" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Roadmap</Link>
                    <Link href="/help" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Help</Link>
                </div>

                <div className="flex items-center space-x-5">
                    <SocialLinks className="hidden sm:flex" iconClassName="w-7 h-7" />
                    <div className="hidden h-6 w-px bg-gray-200 dark:bg-white/10 sm:block" />
                    <ThemeToggle />
                    <div className="flex items-center gap-3">
                        <Link
                            href="https://platform.vouchap.com"
                            className="rounded-full bg-gray-900 px-5 py-2 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                        >
                            Login
                        </Link>
                        <StoreDownloadBadges layout="column" tone="navbar" />
                    </div>
                </div>
            </div>
        </nav>
    );
}
