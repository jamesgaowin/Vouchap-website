import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | Portalflow",
    description: "Privacy Policy for Portalflow",
};

export default function PrivacyPolicy() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-12 lg:py-20 text-gray-800 dark:text-gray-200">
            <h1 className="text-4xl font-bold font-heading mb-4">Privacy Policy</h1>
            <p className="text-sm text-gray-500 mb-8">Last Updated: March 12, 2026</p>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl mb-12 border border-blue-100 dark:border-blue-800">
                <h2 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-300">Summary of Key Points</h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li><strong>Canadian Compliant:</strong> We adhere to PIPEDA and store data securely.</li>
                    <li><strong>Your Data Is Not Sold:</strong> We never sell your receipts, financial data, or client information.</li>
                    <li><strong>AI Transparency:</strong> We use OCR and AI to process receipts and documents. Your data is not used to train public AI models.</li>
                    <li><strong>You Own Your Data:</strong> You can request access, correction, export, or deletion of your data at any time.</li>
                </ul>
            </div>

            <div className="prose dark:prose-invert max-w-none">
                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                    <p>
                        Portalflow (“we,” “us,” or “our”) is a service provided by <strong>Adaven Consulting, Inc.</strong>, located in Winnipeg, Manitoba, Canada.
                        We are committed to protecting the privacy and security of your data.
                        This Privacy Policy explains how we collect, use, and safeguard your information when you use our <strong>mobile application</strong>, <strong>web application</strong> (e.g. platform.vouchap.com), and <strong>marketing website</strong> (vouchap.com) (together, the “Service”).
                    </p>
                    <p className="mt-4">
                        The Service serves two main roles: <strong>Firms</strong> (accounting and tax professionals who manage clients and projects) and <strong>Clients</strong> (individuals or businesses invited by a firm to use the secure portal for receipts, document uploads, and shared tax-filing tasks). This policy applies to both.
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">2. Data We Collect</h2>
                    <h3 className="text-xl font-semibold mb-2">2.1 Information You Provide</h3>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Account information:</strong> Name, email address, and password (and optional profile details) when you register or complete an invite.</li>
                        <li><strong>Firm information:</strong> If you use the Service as a firm, we may store your firm name, logo, and contact details so clients can recognize your branded invite and portal.</li>
                        <li><strong>Client and project data:</strong> Data you enter about clients (e.g. labels, assignees, contact names, emails), service orders, tax-filing projects, to-do items, and follow-up notes.</li>
                        <li><strong>Financial and document data:</strong> Images of receipts and invoices you upload, and any documents you upload in response to document requests (e.g. for tax-filing workflows). We use this to provide receipt tracking, categorization, and secure document handling.</li>
                    </ul>

                    <h3 className="text-xl font-semibold mb-2">2.2 Information Collected Automatically</h3>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Device and usage information:</strong> Device type, operating system, and general usage data to operate, secure, and improve the Service.</li>
                        <li><strong>Invite and access logs:</strong> When you send or accept Secure Portal invites and when you access shared projects, we store the information needed to link you to the correct firm and client space.</li>
                    </ul>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">3. How We Process Your Data (OCR & AI)</h2>
                    <p className="mb-4">
                        We use Optical Character Recognition (OCR) and other AI technologies to extract data from receipts and documents you upload (e.g. dates, amounts, vendors, line items).
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Purpose:</strong> To provide receipt tracking, categorization, and structured data for your own use and, where applicable, for shared tax-filing workflows with your firm.</li>
                        <li><strong>Third-party processing:</strong> We may use secure third-party AI providers for this processing. We have arrangements to ensure your data is not used to train their general-purpose or public models.</li>
                        <li><strong>Human access:</strong> Our personnel do not access your specific financial documents unless you authorize it (e.g. for support or debugging) or we are required by law.</li>
                    </ul>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">4. Data Storage & Security</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Encryption:</strong> Data is encrypted in transit (TLS) and at rest using industry-standard encryption.</li>
                        <li><strong>Storage location:</strong> Our primary database and application infrastructure are hosted with providers that meet high security standards. We aim to keep data in North America where possible.</li>
                        <li><strong>Access control:</strong> Access to your data is restricted by role and purpose (e.g. only your firm and invited clients see the data relevant to their relationship).</li>
                    </ul>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">5. Data Sharing & Third Parties</h2>
                    <p className="mb-2">We share data only with sub-processors necessary to run the Service, such as:</p>
                    <ul className="list-disc pl-6 space-y-1">
                        <li><strong>Supabase:</strong> Database and authentication.</li>
                        <li><strong>Vercel (or similar):</strong> Hosting for our website and web application.</li>
                        <li><strong>Payment processors (e.g. Stripe):</strong> If you pay for the Service, we use a third party to process payments. We do not store full payment card details.</li>
                    </ul>
                    <p className="mt-4">
                        We do not sell your personal data, receipts, or client information. We may disclose data where required by law (e.g. lawful requests from public authorities).
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">6. Your Rights (PIPEDA & GDPR)</h2>
                    <p className="mb-2">Under Canadian PIPEDA and, where applicable, EU/UK GDPR, you have the right to:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
                        <li><strong>Correction:</strong> Request correction of inaccurate data.</li>
                        <li><strong>Deletion:</strong> Request deletion of your account and associated data (“right to be forgotten” where applicable).</li>
                        <li><strong>Portability:</strong> Request an export of your data in a machine-readable format where feasible.</li>
                    </ul>
                    <p className="mt-4">
                        To exercise these rights, contact our Privacy Officer at <a href="mailto:privacy@vouchap.com" className="text-blue-600 dark:text-blue-400 hover:underline">privacy@vouchap.com</a>. We will respond to verified requests within 30 days.
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">7. Data Retention</h2>
                    <p>
                        We retain your data while your account is active and as needed to provide the Service. After you close your account, we will delete or anonymize your data within a reasonable period (e.g. within 60 days for active systems), unless we must retain it for legal, tax, or regulatory reasons.
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">8. Contact Us</h2>
                    <p className="mb-4">
                        For questions about this Privacy Policy or our privacy practices:
                    </p>
                    <address className="not-italic">
                        <strong>Adaven Consulting, Inc.</strong><br />
                        Attn: Privacy Officer<br />
                        Winnipeg, MB, Canada<br />
                        Email: <a href="mailto:privacy@vouchap.com" className="text-blue-600 dark:text-blue-400 hover:underline">privacy@vouchap.com</a>
                    </address>
                </section>
            </div>
        </div>
    );
}
