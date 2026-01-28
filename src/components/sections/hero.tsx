"use client";

import { Search, MapPin, ChevronRight, Utensils, Star, Coffee } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative pt-8 md:pt-16 pb-8 md:pb-16 flex flex-col items-center justify-center overflow-hidden">
      <div className="container relative z-10 px-4">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-3 bg-white border-2 md:border-4 border-black neo-shadow rounded-xl md:rounded-2xl mb-4 md:mb-6 rotate-2"
          >
            <MapPin size={16} className="text-primary md:w-5 md:h-5" />
            <span className="text-[10px] md:text-sm font-black uppercase tracking-widest text-black">
              100% UAE LOCAL FAVORITES
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-7xl lg:text-8xl font-black mb-3 md:mb-6 text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] md:drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] leading-[1.1]"
          >
            THE ULTIMATE <span className="text-white bg-primary px-2 md:px-6 py-1 md:py-2 -rotate-1 inline-block border-2 md:border-4 border-black">DINING</span> <br />
            GUIDE FOR THE UAE
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm md:text-2xl font-black text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] mb-4 md:mb-8 max-w-3xl uppercase leading-tight tracking-tight px-4"
          >
            From hidden Satwa gems to luxury DIFC landmarks. Every cafe, every restaurant, every corner of the 7 Emirates.
          </motion.p>

            {/* Simple CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 md:mb-12"
            >
              <Link
                href="/explore"
                className="bg-primary text-white px-8 md:px-14 py-3 md:py-6 rounded-xl md:rounded-[32px] font-black text-sm md:text-2xl uppercase tracking-widest flex items-center justify-center gap-3 md:gap-4 border-2 md:border-4 border-black neo-btn hover:-rotate-1 transition-all"
              >
                START DISCOVERING <ChevronRight size={20} className="md:w-8 md:h-8" />
              </Link>
            </motion.div>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 w-full px-4">
            {[
              { label: "7 EMIRATES", icon: MapPin, desc: "DUBAI TO FUJAIRAH" },
              { label: "ALL BUDGETS", icon: Star, desc: "LOCAL TO LUXURY" },
              { label: "ALL VIBES", icon: Coffee, desc: "CAFES & MORE" },
            ].map((feature, idx) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="flex flex-row md:flex-col items-center gap-4 p-4 md:p-8 rounded-[20px] md:rounded-[30px] bg-white border-2 md:border-4 border-black neo-shadow hover:-translate-y-1 md:hover:-translate-y-2 transition-all group text-left md:text-center"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 bg-primary border-2 md:border-4 border-black rounded-xl md:rounded-2xl flex items-center justify-center text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-6 transition-transform flex-shrink-0">
                  <feature.icon size={24} className="md:w-8 md:h-8" />
                </div>
                <div>
                  <h4 className="font-black text-black text-base md:text-xl uppercase tracking-tight mb-1">{feature.label}</h4>
                  <p className="text-[10px] md:text-xs font-black text-black/40 uppercase tracking-widest">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Visual */}
      <div className="container mt-12 md:mt-24 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative w-full aspect-[4/3] md:aspect-[21/9] rounded-[30px] md:rounded-[50px] overflow-hidden border-4 md:border-8 border-black neo-shadow-lg"
        >
          <Image
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop"
            alt="UAE Dining"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 right-6 md:right-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 md:gap-6">
            <div className="max-w-xl">
              <h3 className="text-white text-3xl md:text-5xl font-black uppercase tracking-tight drop-shadow-[3px_3px_0px_rgba(0,0,0,1)] md:drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-2 md:mb-4">
                EXPLORE LOCAL <br /> FLAVORS
              </h3>
              <p className="text-white text-sm md:text-xl font-bold uppercase tracking-tight drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                The most comprehensive data set of UAE eateries.
              </p>
            </div>
            <div className="bg-white border-2 md:border-4 border-black p-3 md:p-6 rounded-2xl md:rounded-3xl neo-shadow flex items-center gap-3 md:gap-6">
              <div className="flex -space-x-3 md:-space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 md:border-4 border-black overflow-hidden bg-muted">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="user" />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className="font-black text-black text-[10px] md:text-xs uppercase">Join 50k+ Foodies</p>
                <p className="text-[8px] md:text-[10px] font-bold text-black/40 uppercase">Discovering the UAE</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
