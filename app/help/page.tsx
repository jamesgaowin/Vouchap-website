import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const firmSections = [
  {
    title: "Getting started as a firm",
    items: [
      "Sign up on the web at the registration page and create your firm workspace. Add your firm name, logo, and basic contact details so clients can clearly recognize who is inviting them.",
      "Invite internal teammates (partners, managers, staff) to your firm workspace before you start inviting clients. Each teammate will get their own login and permissions.",
    ],
  },
  {
    title: "Inviting clients to a secure portal",
    items: [
      "From the firm dashboard, create a new client and send them a Secure Portal invite using a single smart link instead of a long instruction email.",
      "Each invite leads to a branded landing page with your firm name and logo. Clients can join on web or mobile, and the invite link will respect your security and expiry settings.",
    ],
  },
  {
    title: "Managing clients, labels, and assignees",
    items: [
      "Use the client list to see all clients at a glance. Each client can have multiple text labels to reflect their status or type (for example: “2024 Tax”, “Bookkeeping”, or “High Priority”).",
      "Open a client detail page to update labels and change the assignee. Only firm admins can reassign clients; this keeps ownership clear and prevents accidental changes.",
    ],
  },
  {
    title: "Creating tax projects and shared to‑dos",
    items: [
      "For each client, create one or more tax‑filing projects (for example: “2024 Personal Tax Return” or “2024 Corporate T2”). Projects help you separate work across tax years and services.",
      "Inside a project, add shared to‑do items that both your firm and the client can see. Use clear, action‑based titles so clients always know exactly what you need from them.",
    ],
  },
  {
    title: "Requesting and reviewing documents",
    items: [
      "Attach document requests directly to tasks (for example: “Upload T4 slips” or “Upload bank statements”). Clients can respond by uploading files from their phone or desktop.",
      "As documents arrive, mark items as received or reviewed so your team can see what is still missing. This replaces long email threads and scattered attachments.",
    ],
  },
  {
    title: "Using Cody (Client Assistant) to scale outreach",
    items: [
      "Use Cody to draft and send Secure Portal invites to many clients at once. You stay in control of who is contacted; Cody simply speeds up the messaging and follow‑up.",
      "Review Cody’s suggested messages before sending. You can adjust tone and content so every invite still feels on‑brand for your firm.",
    ],
  },
  {
    title: "Notifications, reminders, and timelines",
    items: [
      "Clients receive notifications when you invite them, assign a new task, or request additional documents. This keeps tax‑season work moving without constant manual follow‑ups.",
      "On the firm side, use timelines to review the history of invites, uploads, comments, and task changes for each client. This creates one source of truth if you need to audit what happened.",
    ],
  },
  {
    title: "Account, security, and support",
    items: [
      "Firms can control who has access to each client by managing assignees and team membership. Remove access immediately when staff leave your firm to keep data secure.",
      "All document uploads go through a secure portal instead of email attachments. If you need help with setup or a specific workflow, contact support from within the web app.",
    ],
  },
];

const clientSections = [
  {
    title: "Getting started as a client",
    items: [
      "You will receive a Secure Portal invite from your accounting firm, usually by email or message. Open the link on your phone or computer to see who is inviting you.",
      "On the landing page, confirm the firm name and logo, then follow the steps to create your account. You can continue on the web or switch to the mobile app at any time.",
    ],
  },
  {
    title: "Joining your firm’s secure portal",
    items: [
      "After you accept the invite, you will join your firm’s secure portal space. This is where you will see all tasks, document requests, and messages related to your tax‑filing.",
      "If you change devices later, simply log in with the same email or phone number you used when you first accepted the invite.",
    ],
  },
  {
    title: "Understanding projects and tasks",
    items: [
      "Your firm may create one or more projects for you (for example: “2024 Personal Tax Return”). Think of each project as a folder that holds tasks, documents, and status for that work.",
      "Inside a project, you will see a shared to‑do list. Items marked as “For you” are your responsibility; items marked as “For firm” are handled by your accountant or bookkeeper.",
    ],
  },
  {
    title: "Uploading receipts and documents",
    items: [
      "When a task asks you to upload a document, tap or click the upload button to choose files from your device or to use the camera on your phone.",
      "You can upload receipts, PDFs, and other supporting documents directly into the secure portal, instead of sending them as email attachments.",
    ],
  },
  {
    title: "Responding to firm questions",
    items: [
      "Sometimes your firm will ask follow‑up questions or request clarifications inside a task. Reply in the same place so that the full conversation stays attached to the work item.",
      "If something is unclear, you can leave a comment on the relevant task instead of starting a separate email thread.",
    ],
  },
  {
    title: "Using Cody (Client Assistant)",
    items: [
      "Cody can help you understand what the firm is asking for in plain language, summarize long instructions, or remind you which tasks are still outstanding.",
      "You stay in control of what you actually send. Cody is there to help you organize and respond more quickly, not to replace your decisions.",
    ],
  },
  {
    title: "Staying on top of tax‑season deadlines",
    items: [
      "You will receive notifications when your firm assigns a new task, updates a due date, or leaves a comment. Check your portal regularly during tax season to avoid last‑minute rushes.",
      "Use the shared task list as your single checklist for what is left to do. When you finish an item, mark it as done so your firm can see your progress in real time.",
    ],
  },
  {
    title: "Privacy, security, and support",
    items: [
      "Your documents are uploaded to a secure portal built for sensitive tax information. Avoid sending tax documents over regular email whenever possible.",
      "If you lose access, change email addresses, or notice anything unusual, contact your firm or reach out through the support options shown inside the app.",
    ],
  },
];

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white">
      <Navbar />

      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-5xl mx-auto px-6">
          <header className="mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7C3AED] mb-3">
              HELP CENTER
            </p>
            <h1 className="text-3xl lg:text-4xl font-bold font-heading text-gray-900 dark:text-white mb-4 text-balance">
              Using Portalflow as a Firm or as a Client
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed max-w-2xl">
              This guide walks through the key workflows for both sides of the tax‑filing relationship. Pick the
              section that matches your role and follow the steps feature by feature.
            </p>
          </header>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Firm guide */}
            <section aria-labelledby="firm-help-title" className="space-y-6">
              <div>
                <h2
                  id="firm-help-title"
                  className="text-sm font-semibold tracking-[0.18em] uppercase text-[#7C3AED] mb-2"
                >
                  FOR FIRMS
                </h2>
                <p className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Run tax season in one secure workspace.
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start here if you are a partner, manager, or staff at an accounting or bookkeeping firm.
                </p>
              </div>

              <div className="space-y-5">
                {firmSections.map((section) => (
                  <article
                    key={section.title}
                    className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-5"
                  >
                    <h3 className="text-base font-semibold mb-2 text-gray-900 dark:text-white">
                      {section.title}
                    </h3>
                    <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Client guide */}
            <section aria-labelledby="client-help-title" className="space-y-6">
              <div>
                <h2
                  id="client-help-title"
                  className="text-sm font-semibold tracking-[0.18em] uppercase text-sky-600 dark:text-sky-400 mb-2"
                >
                  FOR CLIENTS
                </h2>
                <p className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Know exactly where to go and what to upload.
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start here if you have been invited by a firm and want to understand how to use your secure portal.
                </p>
              </div>

              <div className="space-y-5">
                {clientSections.map((section) => (
                  <article
                    key={section.title}
                    className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-5"
                  >
                    <h3 className="text-base font-semibold mb-2 text-gray-900 dark:text-white">
                      {section.title}
                    </h3>
                    <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

