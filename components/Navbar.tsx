import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from './ThemeToggle';
import SocialLinks from './SocialLinks';

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-black/60 backdrop-blur-lg border-b border-gray-200 dark:border-white/5 transition-colors">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-3">
                    <Image
                        src="/logo.png"
                        alt="Vouchap Logo"
                        width={64}
                        height={64}
                        className="w-12 h-12 object-contain"
                        priority
                    />
                    <span className="text-2xl font-bold font-poppins tracking-tight text-gray-900 dark:text-white">
                        Vouchap
                    </span>
                </Link>

                <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600 dark:text-gray-300">
                    <Link href="/#features" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Product</Link>
                    <Link href="/#marketplace" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Marketplace</Link>
                    <Link href="/#tax-pains" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Tax season pains</Link>
                    <Link href="/#audience" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">For firms & clients</Link>
                    <Link href="/#roadmap" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Roadmap</Link>
                    <Link href="/showcase" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Showcase</Link>
                    <Link href="/help" className="hover:text-[#7C3AED] dark:hover:text-white transition-colors">Help</Link>
                </div>

                <div className="flex items-center space-x-6">
                    <SocialLinks className="hidden sm:flex" iconClassName="w-7 h-7" />
                    <div className="w-px h-6 bg-gray-200 dark:bg-white/10 hidden sm:block" />
                    <ThemeToggle />
                    <Link 
                        href="https://platform.vouchap.com" 
                        className="px-5 py-2.5 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 transition-all transform hover:scale-105"
                    >
                        Login
                    </Link>
                </div>
            </div>
        </nav>
    );
}
