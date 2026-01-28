"use client";

import { motion } from "framer-motion";
import { Coffee, Pizza, Utensils, IceCream, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "Coffee & Cafes", icon: <Coffee />, color: "bg-blue-400", count: "450+" },
  { name: "Best Pizza", icon: <Pizza />, color: "bg-red-400", count: "120+" },
  { name: "Fine Dining", icon: <Utensils />, color: "bg-purple-400", count: "80+" },
  { name: "Hidden Gems", icon: <MapPin />, color: "bg-green-400", count: "200+" },
  { name: "Desserts", icon: <IceCream />, color: "bg-pink-400", count: "150+" },
];

export default function CuratedCategories() {
  return (
    <section className="py-8 md:py-12 bg-white border-y-4 border-black">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-5xl font-black text-black uppercase leading-none mb-2 md:mb-4">
              Explore by <span className="text-primary underline decoration-black decoration-4">Vibe</span>
            </h2>
            <p className="text-black/60 font-bold text-[10px] md:text-xl uppercase tracking-tight">
              Curated collections of the best spots in the Emirates.
            </p>
          </div>
          <Link 
            href="/explore"
            className="flex items-center gap-2 bg-black text-white px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest neo-btn self-start md:self-center"
          >
            See All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? 2 : -2 }}
              className={`p-6 rounded-[24px] border-4 border-black neo-shadow flex flex-col items-center text-center gap-4 ${cat.color} cursor-pointer group`}
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white border-2 border-black rounded-xl flex items-center justify-center text-black group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <div>
                <h3 className="font-black text-sm md:text-lg uppercase leading-tight mb-1">{cat.name}</h3>
                <span className="text-[10px] md:text-xs font-black bg-black/10 px-2 py-1 rounded-full">{cat.count} Spots</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
