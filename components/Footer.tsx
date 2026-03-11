import Link from 'next/link';
import SocialLinks from './SocialLinks';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-black py-12 border-t border-gray-200 dark:border-white/10 text-center md:text-left">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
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
        </footer>
    );
}
