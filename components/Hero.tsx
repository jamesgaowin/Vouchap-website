'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Building2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { webSecurePortalInvite } from '@/lib/landingAssets';
import { screenshotImage } from '@/lib/screenshotImage';

const PLATFORM_BASE = (process.env.NEXT_PUBLIC_WEB_APP_URL || "https://platform.vouchap.com").replace(/\/$/, "");
const SIGNUP_PATH = process.env.NEXT_PUBLIC_WEB_SIGNUP_PATH || "/register";
const SIGNUP_URL = `${PLATFORM_BASE}${SIGNUP_PATH}`;

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#7C3AED]/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Text Content */}
          <motion.div
            // Avoid opacity:0 initial — if client JS fails to hydrate, Hero must remain visible (SSR).
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#7C3AED] animate-pulse"></span>
              <span className="text-sm font-medium text-gray-800 dark:text-gray-300">
                Built for accounting firms & their clients
              </span>
            </div>

            <h1 className="text-3xl lg:text-5xl font-black font-poppins leading-tight mb-6 text-gray-900 dark:text-white pb-1 pr-4 break-words">
              <span className="block sm:whitespace-nowrap">Turn every client email</span>
              <span className="block sm:whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-blue-500 py-1">
                into a secure tax portal invite
              </span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4 max-w-xl leading-relaxed text-balance">
              Send one smart link instead of long instructions. Clients land on a branded, secure page with your
              firm&apos;s name, logo, and clear next steps—on web or mobile—before they ever upload a document.
            </p>

            <ul className="mb-8 max-w-xl space-y-1.5 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <strong className="text-gray-900 dark:text-white">For Firms:</strong> Replace scattered emails and spreadsheets with a repeatable, branded invite flow.
              </li>
              <li>
                <strong className="text-gray-900 dark:text-white">For Clients:</strong> Always know exactly where to go, what to upload, and that it&apos;s safe.
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href={SIGNUP_URL}
                className="flex items-center justify-center space-x-2 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-xl shadow-[#7C3AED]/20"
              >
                <Building2 className="w-5 h-5" />
                <span>Start as a Firm</span>
              </Link>
              <Link
                href={SIGNUP_URL}
                className="inline-flex items-center justify-center space-x-2 bg-white dark:bg-white/5 text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 px-8 py-4 rounded-full font-bold hover:bg-gray-50 dark:hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                <span>I am a Client</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#7C3AED]" />
                <span>Shared To-Do Lists</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#7C3AED]" />
                <span>Bank-Grade Security</span>
              </div>
            </div>
          </motion.div>

          {/* Secure Portal invite landing (branded client entry) */}
          <motion.div
            initial={{ opacity: 1, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[420px] rounded-[28px] border border-gray-200 dark:border-white/15 bg-white dark:bg-black shadow-2xl overflow-hidden">
              <Image
                {...screenshotImage}
                src={webSecurePortalInvite.src}
                alt="Branded Secure Portal invite page with continue on web, QR code, and app store links"
                width={webSecurePortalInvite.width}
                height={webSecurePortalInvite.height}
                className="w-full h-auto object-contain object-center"
                priority
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}