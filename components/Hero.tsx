'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Building2, User, Camera, Search, Filter, Plus, FileText, Check, Clock, ChevronRight, Activity, Users, LayoutDashboard } from 'lucide-react';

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
              <span className="text-sm font-medium text-gray-800 dark:text-gray-300">Powered by aim.link</span>
            </div>

            <h1 className="text-3xl lg:text-5xl font-black font-poppins leading-tight mb-6 text-gray-900 dark:text-white pb-1 pr-4">
              <span className="block whitespace-nowrap">Tax season, without the</span>
              <span className="block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-blue-500 py-1">missing receipts and email chaos.</span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg leading-relaxed text-balance">
              <strong className="text-gray-900 dark:text-white">For Clients:</strong> Never lose medical, tuition, or donation receipts again—scan once, auto-categorized and ready for tax filing.{" "}
              <strong className="text-gray-900 dark:text-white">For Firms:</strong> A client CRM and secure portal that replaces spreadsheet chasing, email threads, and ad‑hoc chat.{" "}
              <strong className="text-gray-900 dark:text-white">Together:</strong> One shared tax‑filing workspace from document collection to final review.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="flex items-center justify-center space-x-2 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-xl shadow-[#7C3AED]/20">
                <Building2 className="w-5 h-5" />
                <span>Start as a Firm</span>
              </button>
              <button className="flex items-center justify-center space-x-2 bg-white dark:bg-white/5 text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 px-8 py-4 rounded-full font-bold hover:bg-gray-50 dark:hover:bg-white/10 transition-colors backdrop-blur-sm">
                <User className="w-5 h-5" />
                <span>Join as a Client</span>
              </button>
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

          {/* Abstract UI Mockups Composition */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[400px] sm:h-[500px] lg:h-[650px] w-full flex items-center justify-center scale-[0.55] sm:scale-75 lg:scale-100 origin-center -mt-10 sm:mt-0"
          >
            {/* Left Screen - Firm CRM Portal (Abstract Desktop) */}
            <motion.div
              initial={{ x: 0, rotate: 0, zIndex: 10 }}
              animate={{ x: -180, rotate: -8, y: 20 }}
              whileHover={{ scale: 1.05, zIndex: 50 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute w-[340px] h-[460px] rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-2xl hidden sm:flex flex-col"
            >
              {/* Header */}
              <div className="h-12 border-b border-gray-100 dark:border-gray-800 flex items-center px-4 justify-between bg-gray-50 dark:bg-gray-900">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded bg-[#7C3AED] flex items-center justify-center text-white text-xs font-bold">F</div>
                  <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
                <div className="flex space-x-2">
                  <Search className="w-4 h-4 text-gray-400" />
                  <Filter className="w-4 h-4 text-gray-400" />
                </div>
              </div>
              {/* Body */}
              <div className="flex flex-1">
                {/* Sidebar */}
                <div className="w-16 border-r border-gray-100 dark:border-gray-800 flex flex-col items-center py-4 space-y-6">
                  <LayoutDashboard className="w-5 h-5 text-gray-400" />
                  <Users className="w-5 h-5 text-[#7C3AED]" />
                  <Activity className="w-5 h-5 text-gray-400" />
                </div>
                {/* Main Content: Client List */}
                <div className="flex-1 p-4 flex flex-col space-y-4">
                  <div className="flex justify-between items-center mb-2">
                    <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="h-6 w-16 bg-[#7C3AED]/10 rounded-full flex items-center justify-center text-xs text-[#7C3AED] font-medium">+ Add</div>
                  </div>
                  {/* Client Rows */}
                  {[
                    { name: 'Acme Corp', tag: 'VIP', color: 'bg-purple-100 text-purple-700' },
                    { name: 'John Doe', tag: 'Tax 2024', color: 'bg-blue-100 text-blue-700' },
                    { name: 'TechStart LLC', tag: 'Pending', color: 'bg-orange-100 text-orange-700' }
                  ].map((client, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border border-gray-100 dark:border-gray-800 rounded-lg bg-gray-50/50 dark:bg-gray-900/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-xs">{client.name[0]}</div>
                        <div>
                          <div className="h-3 w-20 bg-gray-800 dark:bg-gray-300 rounded mb-1"></div>
                          <div className={`text-[10px] px-2 py-0.5 rounded-full inline-block ${client.color}`}>{client.tag}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Screen - Shared Project/To-Do (aim.link synergy) */}
            <motion.div
              initial={{ x: 0, rotate: 0, zIndex: 10 }}
              animate={{ x: 180, rotate: 8, y: 20 }}
              whileHover={{ scale: 1.05, zIndex: 50 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute w-[340px] h-[460px] rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 shadow-2xl hidden sm:flex flex-col"
            >
              {/* Header */}
              <div className="h-14 bg-white dark:bg-gray-950 px-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
                <div>
                  <div className="h-3 w-16 bg-[#7C3AED]/20 rounded mb-1"></div>
                  <div className="h-4 w-32 bg-gray-800 dark:bg-gray-200 rounded"></div>
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-400"><Plus className="w-3 h-3" /></div>
              </div>
              {/* Kanban/Task Board (aim.link DNA) */}
              <div className="flex-1 p-4 flex space-x-3 overflow-hidden">
                {/* Column 1: To Do */}
                <div className="w-40 flex-shrink-0 flex flex-col space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <span>To-Do</span>
                    <span className="bg-gray-200 dark:bg-gray-700 px-1.5 rounded">2</span>
                  </div>
                  <div className="bg-white dark:bg-gray-950 p-3 rounded-lg border border-gray-100 dark:border-gray-800 shadow-sm">
                    <div className="h-3 w-24 bg-gray-800 dark:bg-gray-300 rounded mb-2"></div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-[10px] text-orange-500">
                        <Clock className="w-3 h-3" /> <span>Awaiting</span>
                      </div>
                      <div className="w-5 h-5 rounded-full bg-blue-100 border border-white flex items-center justify-center text-[10px] text-blue-700">U</div>
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-950 p-3 rounded-lg border border-gray-100 dark:border-gray-800 shadow-sm">
                    <div className="h-3 w-20 bg-gray-800 dark:bg-gray-300 rounded mb-2"></div>
                    <div className="flex items-center space-x-1 text-[10px] text-gray-400">
                      <FileText className="w-3 h-3" /> <span>Upload W-2</span>
                    </div>
                  </div>
                </div>
                {/* Column 2: Review */}
                <div className="w-40 flex-shrink-0 flex flex-col space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <span>Review</span>
                    <span className="bg-gray-200 dark:bg-gray-700 px-1.5 rounded">1</span>
                  </div>
                  <div className="bg-white dark:bg-gray-950 p-3 rounded-lg border border-gray-100 dark:border-gray-800 shadow-sm border-l-2 border-l-[#7C3AED]">
                    <div className="h-3 w-24 bg-gray-800 dark:bg-gray-300 rounded mb-2"></div>
                    <div className="flex items-center space-x-1 text-[10px] text-[#7C3AED]">
                      <CheckCircle className="w-3 h-3" /> <span>Ready for Firm</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Center Home Screen - Client App (Dominant Mobile) */}
            <motion.div
              style={{ zIndex: 20 }}
              whileHover={{ scale: 1.05, zIndex: 50, y: -10 }}
              transition={{ duration: 0.5 }}
              className="absolute w-[280px] h-[580px] rounded-[36px] overflow-hidden border-[6px] border-gray-900 shadow-2xl shadow-[#7C3AED]/30 bg-gray-50 dark:bg-black flex flex-col relative"
            >
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-3xl z-50"></div>
              
              {/* App Content */}
              <div className="flex-1 px-5 pt-14 pb-6 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Expenses</div>
                    <div className="text-2xl font-black text-gray-900 dark:text-white">$4,250.00</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#7C3AED]/10 flex items-center justify-center text-[#7C3AED]">
                    <User className="w-5 h-5" />
                  </div>
                </div>

                {/* Big Action Button */}
                <div className="bg-gradient-to-br from-[#7C3AED] to-blue-600 rounded-2xl p-5 text-white shadow-lg mb-6 relative overflow-hidden group cursor-pointer">
                  <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-150 transition-transform duration-500 rounded-full"></div>
                  <div className="relative z-10 flex flex-col items-center justify-center space-y-2">
                    <Camera className="w-8 h-8" />
                    <span className="font-semibold">Scan Receipt</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <div className="text-sm font-bold text-gray-900 dark:text-white">Recent Transactions</div>
                  <div className="text-xs text-[#7C3AED]">See All</div>
                </div>

                {/* Transactions */}
                <div className="flex flex-col space-y-3 flex-1 overflow-hidden">
                  {[
                    { name: 'Office Supplies', amount: '-$120.50', icon: 'O' },
                    { name: 'Software Subs', amount: '-$45.00', icon: 'S' },
                    { name: 'Client Lunch', amount: '-$85.20', icon: 'C' }
                  ].map((tx, i) => (
                    <div key={i} className="bg-white dark:bg-gray-900 p-3 rounded-xl flex items-center justify-between border border-gray-100 dark:border-gray-800 shadow-sm">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center font-bold text-gray-600 dark:text-gray-300">{tx.icon}</div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 dark:text-white">{tx.name}</div>
                          <div className="text-xs text-gray-500">Receipt Scanned <Check className="w-3 h-3 inline text-green-500"/></div>
                        </div>
                      </div>
                      <div className="text-sm font-bold text-gray-900 dark:text-white">{tx.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}