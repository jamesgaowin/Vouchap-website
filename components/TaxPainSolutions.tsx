import Image from "next/image";
import { ASSET_V } from "@/lib/landingAssets";
import { screenshotImage } from "@/lib/screenshotImage";

const v = ASSET_V;
const items = [
  {
    id: 1,
    title: "Receipts that actually show up at tax time",
    pain: "Clients lose medical, tuition, and donation receipts in email and paper piles.",
    solution:
      "Portalflow turns every photo into a structured transaction—auto-categorized and searchable when tax season arrives.",
    image: `/vouchap_landing_assets/web_expenses.png?v=${v}`,
    alt: "Portalflow web Expenses workspace with AI assistant categorizing receipt lines",
  },
  {
    id: 2,
    title: "Clear tasks instead of \"Did you send that W‑2?\"",
    pain: "Document requests are buried across email and chat; nobody is sure what’s missing.",
    solution:
      "Clients see a simple checklist like “Upload W‑2” and “Upload tuition receipt”, and firms track progress in one shared view.",
    image: `/vouchap_landing_assets/web_tax_collaboration.png?v=${v}`,
    alt: "Tax filing engagement with shared tasks and Tina tax assistant routing documents",
  },
  {
    id: 3,
    title: "A CRM built for tax, not sales",
    pain: "Generic CRMs are expensive, clunky, and not designed for recurring tax seasons.",
    solution:
      "Portalflow gives firms a lightweight client list with tax-year tags, assignees, and status—exactly what a tax team needs.",
    image: `/vouchap_landing_assets/web_firm_clients.png?v=${v}`,
    alt: "Firm Clients table with status, assignee, and Cody client assistant",
  },
  {
    id: 4,
    title: "Every client, every tax year, in one place",
    pain: "Partners dig through emails and spreadsheets to remember what was agreed and what’s next.",
    solution:
      "See tags like “Tax 2024”, the responsible preparer, and follow-up history on a single client page.",
    image: `/vouchap_landing_assets/web_firm_insights.png?v=${v}`,
    alt: "Firm Insights dashboard with clients by status and engagements overview",
  },
  {
    id: 5,
    title: "One shared tax-filing project for both sides",
    pain: "Clients don’t understand the process; firms can’t see at a glance what’s waiting on whom.",
    solution:
      "Shared tax projects with To‑Do / Review columns make the workflow visible to both the client and the firm.",
    image: `/vouchap_landing_assets/web_firm_engagement.png?v=${v}`,
    alt: "Firm engagement workspace with firm/client tasks and Tina tax assistant",
  },
  {
    id: 6,
    title: "A branded, secure portal instead of ad‑hoc email",
    pain: "Sensitive tax documents are emailed or sent over chat, hurting both security and brand trust.",
    solution:
      "Portalflow gives firms a branded, encrypted document portal where every upload is tied to the right client and tax year.",
    image: `/vouchap_landing_assets/web_firm_service_catalog.png?v=${v}`,
    alt: "Firm Service Catalog with published US and Canada tax service templates",
  },
];

export default function TaxPainSolutions() {
  return (
    <section id="tax-pains" className="py-24 bg-white dark:bg-black border-y border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-bold font-heading mb-4 text-gray-900 dark:text-white text-balance">
            The real tax-season pains we designed Portalflow to solve
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg text-balance">
            From missing receipts to chaotic document collection, Portalflow connects client apps and firm workspaces
            into one tax-filing flow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="group h-full flex flex-col rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50/60 dark:bg-white/5 overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white text-balance">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wide text-red-500/80 mb-1">
                  Pain
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.pain}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-500/80 mb-1">
                  Our solution
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {item.solution}
                </p>
              </div>
              <div className="w-full bg-black/5 dark:bg-white/5 p-2.5 sm:p-3">
                <Image
                  {...screenshotImage}
                  src={item.image}
                  alt={item.alt}
                  width={1024}
                  height={632}
                  className="w-full h-auto rounded-xl sm:rounded-2xl object-contain object-center group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

