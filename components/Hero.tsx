'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle, ArrowRight } from 'lucide-react';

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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#7C3AED] animate-pulse"></span>
              <span className="text-sm font-medium text-gray-300">New: Multi-Currency Support</span>
            </div>

            <h1 className="text-3xl lg:text-5xl font-black font-poppins leading-tight mb-6 text-gray-900 dark:text-white pb-1 pr-4">
              <span className="block whitespace-nowrap">Voucher Snapping,</span>
              <span className="block whitespace-nowrap text-gradient py-1">Balance Clarity.</span>
            </h1>

            <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
              Designed for entrepreneurs and new immigrants. Turn paper receipts into tax-ready data instantly with AI.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="flex items-center justify-center space-x-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-colors shadow-xl shadow-white/10">
                <span>Start for Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="flex items-center justify-center space-x-2 bg-white/5 text-white border border-white/10 px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors backdrop-blur-sm">
                <span>View Demo</span>
              </button>
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#7C3AED]" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#7C3AED]" />
                <span>Supabase Secure</span>
              </div>
            </div>
          </motion.div>

          {/* New App Mockup Composition */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[300px] sm:h-[450px] lg:h-[600px] w-full flex items-center justify-center scale-[0.45] sm:scale-75 lg:scale-100 origin-center -mt-16 sm:mt-0"
          >
            {/* Center Home Screen - Dominant */}
            <motion.div
              style={{ zIndex: 20 }}
              whileHover={{ scale: 1.05, zIndex: 50 }}
              transition={{ duration: 0.5 }}
              className="absolute w-[280px] rounded-[32px] overflow-hidden border-4 border-gray-800 shadow-2xl shadow-purple-500/20"
            >
              <Image
                src="/app-home.jpg"
                alt="Vouchap Home"
                width={280}
                height={600}
                className="w-full h-auto object-cover -mt-[30px]"
                priority
              />
            </motion.div>

            {/* Left Screen - List - Tilted */}
            <motion.div
              initial={{ x: 0, rotate: 0, zIndex: 10 }}
              animate={{ x: -160, rotate: -12, y: 40 }}
              whileHover={{ scale: 1.05, zIndex: 50, opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute w-[260px] rounded-[32px] overflow-hidden border-4 border-gray-800/80 shadow-xl opacity-80"
            >
              <Image
                src="/app-list.jpg"
                alt="Vouchap Lists"
                width={260}
                height={560}
                className="w-full h-auto object-cover -mt-[30px]"
              />
            </motion.div>

            {/* Right Screen - Chat/Details - Tilted */}
            <motion.div
              initial={{ x: 0, rotate: 0, zIndex: 10 }}
              animate={{ x: 160, rotate: 12, y: 40 }}
              whileHover={{ scale: 1.05, zIndex: 50, opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute w-[260px] rounded-[32px] overflow-hidden border-4 border-gray-800/80 shadow-xl opacity-80"
            >
              <Image
                src="/app-chat.jpg"
                alt="Vouchap Chat"
                width={260}
                height={560}
                className="w-full h-auto object-cover -mt-[30px]"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
