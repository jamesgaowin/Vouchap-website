import Image from "next/image";
import { webCodyAssistant, webSecurePortalInvite } from "@/lib/landingAssets";
import { screenshotImage } from "@/lib/screenshotImage";

export default function FirmInviteHighlight() {
  return (
    <section className="py-24 overflow-x-clip bg-gray-50/80 dark:bg-black/40 border-y border-gray-200 dark:border-white/5">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#7C3AED] mb-3">
            FIRM → CLIENT INVITE FLOW
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold font-heading mb-4 text-gray-900 dark:text-white text-balance">
            A branded, secure landing page every time you invite a client.
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base mb-5 leading-relaxed">
            Instead of sending instructions in long emails, firms share a single smart link. Clients land on a page
            branded with the firm&apos;s name and logo, clearly showing they&apos;re joining a secure portal.
          </p>
          <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-semibold text-gray-900 dark:text-white">Reassure nervous clients:</span>{" "}
              they instantly see who is inviting them and that documents are handled in a bank‑grade environment.
            </li>
            <li>
              <span className="font-semibold text-gray-900 dark:text-white">Fewer \"how do I start?\" emails:</span>{" "}
              the page tells them exactly what happens next and how to continue on web or mobile.
            </li>
            <li>
              <span className="font-semibold text-gray-900 dark:text-white">Frictionless app handoff:</span>{" "}
              mobile users tap <span className="font-mono text-xs">Open App</span>, while desktop users get a QR code and
              App Store buttons.
            </li>
          </ul>
        </div>
        <div className="relative flex justify-center lg:justify-end min-w-0">
          <div className="relative w-full max-w-sm group overflow-x-clip px-1 sm:overflow-visible sm:px-0">
            {/* Primary: Secure Portal invite landing */}
            <div className="relative z-20 w-[76%] mx-auto rounded-[24px] border border-gray-200 dark:border-white/15 bg-white dark:bg-black shadow-2xl overflow-hidden transition-transform transition-shadow duration-300 ease-out group-hover:-translate-y-1.5 group-hover:-translate-x-1 group-hover:shadow-[0_30px_80px_rgba(15,23,42,0.45)] group-hover:scale-[1.01] hover:z-30 hover:-translate-y-2 hover:-translate-x-1.5 hover:scale-[1.03]">
              <Image
                {...screenshotImage}
                src={webSecurePortalInvite.src}
                alt="Secure Portal invite landing page with firm branding and continue on web"
                width={webSecurePortalInvite.width}
                height={webSecurePortalInvite.height}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Secondary: Cody client assistant */}
            <div className="absolute top-10 right-[2%] w-[52%] max-w-[280px] rounded-[22px] border border-gray-200 dark:border-white/20 bg-white dark:bg-black/90 shadow-xl overflow-hidden rotate-[14deg] origin-bottom-right transition-transform transition-shadow duration-300 ease-out z-10 group-hover:-translate-y-1.5 group-hover:translate-x-1.5 group-hover:rotate-[10deg] group-hover:scale-[0.99] hover:z-30 hover:-translate-y-2 hover:translate-x-2 hover:rotate-[6deg] hover:scale-[1.03]">
              <Image
                {...screenshotImage}
                src={webCodyAssistant.src}
                alt="Cody client assistant chat extracting structured client details from uploads"
                width={webCodyAssistant.width}
                height={webCodyAssistant.height}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
