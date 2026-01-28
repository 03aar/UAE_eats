"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, ArrowUpRight, Sparkles } from "lucide-react";
import { RESTAURANTS } from "@/lib/data";

export default function RareFinds() {
  const rareFinds = RESTAURANTS.filter(r => 
    [101, 107, 108, 120].includes(r.id)
  );

  return (
    <section className="py-8 md:py-16 bg-white border-y-4 border-black overflow-hidden">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 mb-6 md:mb-12">
          <div className="max-w-2xl text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2 md:mb-4">
              <div className="w-6 h-6 md:w-10 md:h-10 bg-primary border-2 md:border-4 border-black rounded-lg md:rounded-xl flex items-center justify-center text-white neo-shadow-sm rotate-3">
                <Sparkles size={12} className="md:w-6 md:h-6" />
              </div>
              <span className="text-[10px] md:text-sm font-black uppercase tracking-widest text-primary">
                Curated Rare Gems
              </span>
            </div>
            <h2 className="text-3xl md:text-6xl font-black text-black uppercase leading-[0.9] mb-3 md:mb-4">
              THE <span className="text-white bg-black px-2 md:px-4 py-1 -rotate-1 inline-block border-2 md:border-4 border-black">RARE</span> <br />
              FIND COLLECTION
            </h2>
            <p className="text-black/70 text-[10px] md:text-xl font-bold uppercase tracking-tight leading-tight">
              A handpicked selection of the UAE's most unique, hidden, and award-winning dining experiences.
            </p>
          </div>
          
          <motion.div 
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 md:w-40 md:h-40 bg-secondary border-2 md:border-4 border-black rounded-full flex items-center justify-center text-white neo-shadow-lg p-3 md:p-6 text-center"
          >
            <p className="font-black text-[8px] md:text-sm uppercase leading-tight tracking-tighter">
              EXPLORE THE UNKNOWN
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-10">
          {rareFinds.map((res, idx) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col"
            >
              <div className="relative aspect-square rounded-[20px] md:rounded-[40px] overflow-hidden border-2 md:border-4 border-black neo-shadow mb-3 md:mb-6 group-hover:-translate-y-1 transition-transform">
                <Image
                  src={res.image}
                  alt={res.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-2 right-2 bg-white border-2 border-black px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase flex items-center gap-1 shadow-sm">
                  <Star size={8} className="fill-primary text-primary md:w-3 md:h-3" /> {res.rating}
                </div>
              </div>
              
              <div className="px-1">
                <div className="flex items-center gap-1 mb-1">
                  <MapPin size={8} className="text-primary md:w-3 md:h-3" />
                  <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-black/40">{res.emirate}</span>
                </div>
                <h3 className="text-xs md:text-2xl font-black text-black uppercase leading-none mb-1 md:mb-3 group-hover:text-primary transition-colors truncate">
                  {res.name}
                </h3>
                <p className="text-[8px] md:text-xs font-bold text-black/60 uppercase tracking-tight mb-3 md:mb-6 line-clamp-2">
                  {res.description}
                </p>
                <button 
                  onClick={() => window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: res.mapsUrl } }, "*")}
                  className="flex items-center gap-1 md:gap-2 text-primary font-black uppercase text-[8px] md:text-xs tracking-widest hover:gap-3 transition-all underline decoration-2 underline-offset-2"
                >
                  DISCOVER <ArrowUpRight size={10} className="md:w-4 md:h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 md:mt-24 flex justify-center">
          <Link
            href="/explore"
            className="bg-black text-white px-8 md:px-16 py-3 md:py-6 rounded-lg md:rounded-2xl font-black text-xs md:text-xl uppercase tracking-widest border-2 md:border-4 border-black neo-btn hover:-rotate-1 transition-all"
          >
            VIEW FULL DIRECTORY
          </Link>
        </div>
      </div>
    </section>
  );
}
