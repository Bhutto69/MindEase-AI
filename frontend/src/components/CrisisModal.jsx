import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

export default function CrisisModal({ show, onClose }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/60"
        >
          <motion.div
            initial={{ y: 50, scale: 0.9 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 50, scale: 0.9 }}
            className="bg-[#ef4444] text-white w-full max-w-3xl rounded-2xl p-10 shadow-sm relative overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-8 right-8 text-white/60 hover:text-white text-2xl font-medium p-2"
            >
              ✕
            </button>

            <div className="flex items-start gap-6 mb-10">
              <div className="p-4 bg-white/20 rounded-2xl">
                <AlertCircle size={40} />
              </div>
              <div>
                <h2 className="text-4xl font-semibold tracking-tight mb-2">
                  Crisis Support
                </h2>
                <p className="text-red-100 text-lg font-medium opacity-90 leading-tight">
                  If you're in crisis or need immediate support, please reach out:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
              <div className="bg-white/10 border border-white/20 p-8 rounded-2xl">
                <p className="text-xs font-semibold text-red-200 mb-2">
                  Umang — 24/7 Mental Health Helpline (free)
                </p>
                <p className="text-4xl font-semibold tracking-tighter">0311-7786264</p>
              </div>
              <div className="bg-white/10 border border-white/20 p-8 rounded-2xl">
                <p className="text-xs font-semibold text-red-200 mb-2">
                  National Youth Helpline
                </p>
                <p className="text-4xl font-semibold tracking-tight leading-none">0800-69457</p>
              </div>
              <div className="bg-white/10 border border-white/20 p-8 rounded-2xl">
                <p className="text-xs font-semibold text-red-200 mb-2">
                  Emergency Services (Pakistan)
                </p>
                <p className="text-5xl font-semibold tracking-tighter leading-none">1122</p>
              </div>
              <div className="bg-white/10 border border-white/20 p-8 rounded-2xl">
               <p className="text-xs font-semibold text-red-200 mb-2">
                  More Verified Helplines
                </p>
                <a
                  href="https://findahelpline.com/countries/pk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-semibold tracking-tight underline break-all"
                >
                  findahelpline.com/pk
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}