import Image from 'next/image';

export default function SocialLinks({ className = "", iconClassName = "w-8 h-8" }: { className?: string, iconClassName?: string }) {
    return (
        <div className={`flex items-center space-x-3 text-gray-500 dark:text-gray-400 ${className}`}>

            {/* Facebook */}
            <a
                href="https://www.facebook.com/vouchap"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-110"
                aria-label="Follow on Facebook"
            >
                <Image
                    src="/facebook.png"
                    alt="Facebook"
                    width={32}
                    height={32}
                    className={`${iconClassName} object-contain`}
                />
            </a>

            {/* LinkedIn */}
            <a
                href="https://www.linkedin.com/company/vouchap"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-110"
                aria-label="Follow on LinkedIn"
            >
                <Image
                    src="/linkedin.png"
                    alt="LinkedIn"
                    width={32}
                    height={32}
                    className={`${iconClassName} object-contain`}
                />
            </a>

            {/* Instagram */}
            <a
                href="https://www.instagram.com/vouchap/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-110"
                aria-label="Follow on Instagram"
            >
                <Image
                    src="/instagram.png"
                    alt="Instagram"
                    width={32}
                    height={32}
                    className={`${iconClassName} object-contain`}
                />
            </a>

            {/* WhatsApp */}
            <a
                href="https://api.whatsapp.com/send?phone=19124841016&text=Hello"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-110"
                aria-label="Contact on WhatsApp"
            >
                <Image
                    src="/whatsapp.png"
                    alt="WhatsApp"
                    width={32}
                    height={32}
                    className={`${iconClassName} object-contain`}
                />
            </a>

        </div>
    );
}
