import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | Vouchap",
    description: "Privacy Policy for Vouchap",
};

export default function PrivacyPolicy() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-12 lg:py-20 text-gray-800 dark:text-gray-200">
            <h1 className="text-4xl font-bold font-heading mb-4">Privacy Policy</h1>
            <p className="text-sm text-gray-500 mb-8">Last Updated: February 1, 2026</p>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl mb-12 border border-blue-100 dark:border-blue-800">
                <h2 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-300">Summary of Key Points</h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li><strong>We are Canadian Compliant:</strong> We adhere to PIPEDA and store data securely.</li>
                    <li><strong>Your Financial Data is Sacred:</strong> We never sell your receipts or accounting data.</li>
                    <li><strong>AI Transparency:</strong> We use OCR technology to process receipts, but your data is not used to train public AI models.</li>
                    <li><strong>You Own Your Data:</strong> You can export or delete your data at any time.</li>
                </ul>
            </div>

            <div className="prose dark:prose-invert max-w-none">
                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                    <p>
                        Vouchap ("we," "us," or "our") is a service provided by <strong>Adaven Consulting, Inc.</strong>, located in Winnipeg, Manitoba, Canada.
                        We are committed to protecting the privacy and security of your financial data.
                        This Privacy Policy explains how we collect, use, and safeguard your information when you use our mobile application and website ("Service").
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">2. Data Collection</h2>
                    <h3 className="text-xl font-semibold mb-2">2.1 Information You Provide</h3>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Account Information:</strong> Name, email address, password, and company details required for registration.</li>
                        <li><strong>Service Data (Financial):</strong> Images of receipts, invoices, and bank transaction details you upload for processing.</li>
                        <li><strong>QuickBooks Integration:</strong> If you link your QuickBooks account, we access data strictly defined by your authorization (e.g., Chart of Accounts, Vendors) to facilitate synchronization.</li>
                    </ul>

                    <h3 className="text-xl font-semibold mb-2">2.2 Automatically Collected Information</h3>
                    <ul className="list-disc pl-6 mb-4 space-y-2">
                        <li><strong>Device Information:</strong> Device model, OS version, and unique identifiers (for debugging and security).</li>
                        <li><strong>Usage Logs:</strong> Interaction data to help us improve user experience and system performance.</li>
                    </ul>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">3. How We Process Your Data (OCR & AI)</h2>
                    <p className="mb-4">
                        We use Artificial Intelligence (AI) and Optical Character Recognition (OCR) technologies to extract data from your uploaded documents.
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>**Data Processing:** Uploaded images are processed to extract dates, amounts, vendors, and line items.</li>
                        <li>**Third-Party Processing:** We may utilize secure third-party AI providers (e.g., Azure AI, OpenAI Enterprise) for this purpose. <strong>We have strict agreements ensuring your data is NOT used to train their foundational models.</strong></li>
                        <li>**Human Review:** Vouchap personnel do not access your specific financial documents unless explicitly authorized by you for customer support or debugging purposes.</li>
                    </ul>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">4. Data Storage & Security</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Encryption:</strong> All data is encrypted in transit using TLS 1.2+ and at rest using AES-256 encryption.</li>
                        <li><strong>Storage Location:</strong> Our primary database and storage (Supabase) providers adhere to high security standards. We strive to store data within North America.</li>
                        <li><strong>Access Control:</strong> Strict role-based access controls (RBAC) are implemented to limit internal access to your data.</li>
                    </ul>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">5. QuickBooks Data Compliance</h2>
                    <p className="mb-4">
                        Vouchap adheres to the Intuit Developer Terms. Specifically regarding your QuickBooks data:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>We only access data necessary to perform the sync function you requested.</li>
                        <li><strong>We do not sell, rent, or trade your QuickBooks financial data to any third parties.</strong></li>
                        <li>Data received from Intuit APIs is used solely to provide the Vouchap service to you.</li>
                    </ul>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">6. Data Sharing & Third Parties</h2>
                    <p className="mb-2">We share data only with essential sub-processors required to run our service:</p>
                    <ul className="list-disc pl-6 space-y-1">
                        <li><strong>Supabase:</strong> Database and Authentication services.</li>
                        <li><strong>Stripe:</strong> Payment processing (we do not store credit card numbers).</li>
                        <li><strong>Vercel:</strong> Web hosting and deployment.</li>
                    </ul>
                    <p className="mt-4">We will comply with lawful requests from public authorities, including to meet national security or law enforcement requirements.</p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">7. Your Rights (PIPEDA & GDPR)</h2>
                    <p className="mb-2">Under Canadian PIPEDA and EU GDPR, you have the right to:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>**Access:** Request a copy of the personal data we hold about you.</li>
                        <li>**Correction:** Request correction of inaccurate data.</li>
                        <li>**Deletion ("Right to be Forgotten"):** Request deletion of your account and associated data.</li>
                        <li>**Portability:** Export your service data in a machine-readable format.</li>
                    </ul>
                    <p className="mt-4">
                        To exercise these rights, please contact our Privacy Officer at: <a href="mailto:privacy@vouchap.com" className="text-blue-600 dark:text-blue-400 hover:underline">privacy@vouchap.com</a>.
                        We will respond to verified requests within 30 days.
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">8. Data Retention</h2>
                    <p>
                        We retain your data only as long as your account is active. Upon account cancellation, your data will be marked for deletion and permanently removed from our active databases within 60 days, unless a longer retention period is required by tax law or legal obligations.
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
                    <p className="mb-4">
                        If you have any questions about this Privacy Policy, please contact us at:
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
