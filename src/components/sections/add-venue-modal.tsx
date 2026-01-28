"use client";

import { useState } from "react";
import { X, Plus, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AddVenueModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white border-4 border-black neo-shadow-lg rounded-[32px] overflow-hidden"
          >
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6 md:mb-8">
                <h2 className="text-2xl md:text-4xl font-black text-black uppercase tracking-tight leading-none">
                  ADD <span className="text-primary">VENUE</span>
                </h2>
                <button 
                  onClick={onClose}
                  className="w-10 h-10 md:w-12 md:h-12 border-2 md:border-4 border-black rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-6">
                  <div className="flex flex-col gap-1 md:gap-2">
                    <label className="text-[10px] md:text-xs font-black uppercase tracking-widest text-black/40 ml-1">Venue Name</label>
                    <input
                      required
                      type="text"
                      placeholder="E.G. AL FANAR SEAFOOD"
                      className="w-full bg-muted/30 border-2 md:border-4 border-black rounded-xl md:rounded-2xl py-3 md:py-4 px-4 md:px-6 outline-none focus:bg-white transition-all text-sm md:text-lg font-black uppercase tracking-tight placeholder:text-black/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div className="flex flex-col gap-1 md:gap-2">
                      <label className="text-[10px] md:text-xs font-black uppercase tracking-widest text-black/40 ml-1">Emirate</label>
                      <select className="w-full bg-white border-2 md:border-4 border-black rounded-xl md:rounded-2xl py-3 md:py-4 px-4 md:px-6 outline-none appearance-none font-black uppercase text-xs md:text-sm tracking-widest">
                        <option>Dubai</option>
                        <option>Abu Dhabi</option>
                        <option>Sharjah</option>
                        <option>Ajman</option>
                        <option>Umm Al Quwain</option>
                        <option>Ras Al Khaimah</option>
                        <option>Fujairah</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1 md:gap-2">
                      <label className="text-[10px] md:text-xs font-black uppercase tracking-widest text-black/40 ml-1">Category</label>
                      <select className="w-full bg-white border-2 md:border-4 border-black rounded-xl md:rounded-2xl py-3 md:py-4 px-4 md:px-6 outline-none appearance-none font-black uppercase text-xs md:text-sm tracking-widest">
                        <option>Restaurant</option>
                        <option>Cafe</option>
                        <option>Coffee Shop</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 md:gap-2">
                    <label className="text-[10px] md:text-xs font-black uppercase tracking-widest text-black/40 ml-1">Map Link (Optional)</label>
                    <input
                      type="url"
                      placeholder="GOOGLE MAPS URL"
                      className="w-full bg-muted/30 border-2 md:border-4 border-black rounded-xl md:rounded-2xl py-3 md:py-4 px-4 md:px-6 outline-none focus:bg-white transition-all text-sm md:text-lg font-black uppercase tracking-tight placeholder:text-black/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-4 md:mt-6 w-full bg-primary text-white py-4 md:py-6 rounded-xl md:rounded-2xl font-black text-base md:text-xl uppercase tracking-widest border-2 md:border-4 border-black neo-btn flex items-center justify-center gap-3"
                  >
                    SUBMIT VENUE <Plus size={20} />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 md:py-20 text-center"
                >
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-primary text-white border-2 md:border-4 border-black rounded-full flex items-center justify-center mb-6 md:mb-8 neo-shadow">
                    <Check size={32} className="md:w-12 md:h-12" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight mb-2 md:mb-4">SENT SUCCESSFULLY!</h3>
                  <p className="text-black/60 font-bold uppercase text-xs md:text-sm">We'll review your venue and add it to the list soon.</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
