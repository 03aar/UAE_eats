"use client";

import { useState } from "react";
import {
  Search,
  MapPin,
  Star,
  Car,
  DollarSign,
  Coffee,
  Navigation as NavIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { RESTAURANTS, type Restaurant } from "@/lib/data";

export default function RestaurantDiscovery() {
  const [search, setSearch] = useState("");
  const [emirate, setEmirate] = useState("All");
  const [budget, setBudget] = useState("All");
  const [type, setType] = useState("All");
  const [parking, setParking] = useState("All");

  const filteredRestaurants = RESTAURANTS.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.category.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase());
    const matchesEmirate = emirate === "All" || r.emirate === emirate;
    const matchesBudget = budget === "All" || r.budget === budget;
    const matchesType = type === "All" || r.type === type;
    const matchesParking =
      parking === "All" || (parking === "Available" ? r.parking : !r.parking);
    return (
      matchesSearch &&
      matchesEmirate &&
      matchesBudget &&
      matchesType &&
      matchesParking
    );
  });

  const emirates = [
    "All",
    "Dubai",
    "Abu Dhabi",
    "Sharjah",
    "Ajman",
    "Umm Al Quwain",
    "Ras Al Khaimah",
    "Fujairah",
  ];
  const budgets = ["All", "Budget Friendly", "Mid-range", "Luxury Premium"];
  const types = ["All", "Restaurant", "Cafe", "Coffee Shop"];
  const parkingOptions = ["All", "Available", "Not Available"];

  return (
    <section id="explore" className="relative z-10 pt-10 md:pt-20 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-8 md:gap-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 bg-white border-2 md:border-4 border-black p-4 md:p-10 neo-shadow-lg rounded-[16px] md:rounded-[40px]">
            <div className="max-w-2xl text-center md:text-left">
              <span className="text-primary font-black tracking-widest uppercase text-[8px] md:text-sm mb-1 md:mb-4 block">
                The UAE's Ultimate Guide
              </span>
              <h2 className="text-2xl md:text-6xl font-black text-black mb-2 md:mb-4 leading-none">
                Dubai & UAE{" "}
                <span className="bg-primary text-white px-1.5 md:px-4 py-0.5 md:py-1 -rotate-2 inline-block border-2 border-black">
                  Massive
                </span>{" "}
                List
              </h2>
              <p className="text-black/70 text-[10px] md:text-xl font-bold uppercase tracking-tight leading-tight">
                Browse our expanded database of over 10,000 recommendations
                across Dubai and all 7 emirates.
              </p>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-col gap-3 md:gap-6 p-3 md:p-8 rounded-[16px] md:rounded-[40px] bg-white border-2 md:border-4 border-black neo-shadow-lg">
            <div className="relative">
              <Search className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 text-black w-4 h-4 md:w-6 md:h-6" />
              <input
                type="text"
                placeholder="Find Indian, Italian, Cafes..."
                className="w-full bg-muted/30 border-2 border-black rounded-lg md:rounded-2xl py-2 md:py-5 pl-10 md:pl-16 pr-4 md:pr-6 outline-none focus:bg-white transition-all text-[10px] md:text-lg font-black uppercase tracking-tight"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
              <div className="flex flex-col gap-1 md:gap-2">
                <label className="text-[6px] md:text-[10px] font-black uppercase tracking-widest text-black ml-1 md:ml-2">
                  Where?
                </label>
                <div className="relative">
                  <MapPin className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-primary w-3 h-3 md:w-4 md:h-4" />
                  <select
                    className="w-full bg-white border-2 border-black rounded-md md:rounded-xl py-1.5 md:py-4 pl-6 md:pl-12 pr-4 md:pr-8 outline-none appearance-none cursor-pointer font-black uppercase text-[7px] md:text-xs tracking-widest truncate"
                    value={emirate}
                    onChange={(e) => setEmirate(e.target.value)}
                  >
                    {emirates.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1 md:gap-2">
                <label className="text-[6px] md:text-[10px] font-black uppercase tracking-widest text-black ml-1 md:ml-2">
                  Budget
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-primary w-3 h-3 md:w-4 md:h-4" />
                  <select
                    className="w-full bg-white border-2 border-black rounded-md md:rounded-xl py-1.5 md:py-4 pl-6 md:pl-12 pr-4 md:pr-8 outline-none appearance-none cursor-pointer font-black uppercase text-[7px] md:text-xs tracking-widest truncate"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1 md:gap-2">
                <label className="text-[6px] md:text-[10px] font-black uppercase tracking-widest text-black ml-1 md:ml-2">
                  Category
                </label>
                <div className="relative">
                  <Coffee className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-primary w-3 h-3 md:w-4 md:h-4" />
                  <select
                    className="w-full bg-white border-2 border-black rounded-md md:rounded-xl py-1.5 md:py-4 pl-6 md:pl-12 pr-4 md:pr-8 outline-none appearance-none cursor-pointer font-black uppercase text-[7px] md:text-xs tracking-widest truncate"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    {types.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1 md:gap-2">
                <label className="text-[6px] md:text-[10px] font-black uppercase tracking-widest text-black ml-1 md:ml-2">
                  Parking
                </label>
                <div className="relative">
                  <Car className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-primary w-3 h-3 md:w-4 md:h-4" />
                  <select
                    className="w-full bg-white border-2 border-black rounded-md md:rounded-xl py-1.5 md:py-4 pl-6 md:pl-12 pr-4 md:pr-8 outline-none appearance-none cursor-pointer font-black uppercase text-[7px] md:text-xs tracking-widest truncate"
                    value={parking}
                    onChange={(e) => setParking(e.target.value)}
                  >
                    {parkingOptions.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-10">
            <AnimatePresence mode="popLayout">
              {filteredRestaurants.map((res) => (
                <motion.div
                  key={res.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-[16px] md:rounded-[40px] overflow-hidden border-2 border-black neo-shadow transition-all duration-300 flex flex-col hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[4px_4px_0px_0px_rgba(215,25,33,1)] md:hover:shadow-[12px_12px_0px_0px_rgba(215,25,33,1)]"
                >
                  <div className="relative h-32 md:h-64 overflow-hidden border-b-2 border-black">
                    <Image
                      src={res.image}
                      alt={res.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute top-1 md:top-4 left-1 md:left-4 flex flex-col gap-1 md:gap-2">
                      <div className="bg-white border-2 border-black px-1.5 md:px-3 py-0.5 md:py-1.5 rounded-md md:rounded-xl flex items-center gap-1 md:gap-2 shadow-sm">
                        <Star
                          size={10}
                          className="fill-primary text-primary md:w-4 md:h-4"
                        />
                        <span className="text-[8px] md:text-xs font-black text-black">
                          {res.rating}
                        </span>
                      </div>
                    </div>

                    <div className="absolute top-1 md:top-4 right-1 md:right-4">
                      <div className="bg-primary text-white border-2 border-black px-1.5 md:px-3 py-0.5 md:py-1.5 rounded-md md:rounded-xl text-[6px] md:text-[10px] font-black uppercase tracking-widest">
                        {res.category}
                      </div>
                    </div>

                    <div className="absolute bottom-1 md:bottom-4 left-1 md:left-4 right-1 md:right-4 bg-white border-2 border-black p-1 md:p-3 rounded-lg md:rounded-2xl">
                      <h3 className="text-[8px] md:text-lg font-black text-black uppercase tracking-tight leading-none truncate">
                        {res.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-2 md:p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-4">
                      <MapPin size={8} className="text-primary md:w-4 md:h-4" />
                      <span className="text-[6px] md:text-[10px] font-black text-black/60 uppercase tracking-widest">
                        {res.emirate}
                      </span>
                      <span className="text-[6px] md:text-[10px] font-black text-primary uppercase ml-auto">
                        {res.priceIndicator}
                      </span>
                    </div>

                    <p className="text-black/80 font-bold text-[8px] md:text-sm mb-2 md:mb-6 line-clamp-2 leading-tight md:leading-relaxed">
                      {res.description}
                    </p>

                    <div className="grid grid-cols-2 gap-1 md:gap-3 mb-2 md:mb-6">
                      <div className="flex items-center gap-1 md:gap-2 p-1 md:p-3 rounded-md md:rounded-xl bg-muted/30 border-2 border-black/10">
                        <DollarSign
                          size={8}
                          className="text-primary md:w-3 md:h-3"
                        />
                        <span className="text-[6px] md:text-[8px] font-black uppercase text-black/60 truncate">
                          {res.budget}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 md:gap-2 p-1 md:p-3 rounded-md md:rounded-xl bg-muted/30 border-2 border-black/10">
                        <Car size={8} className="text-primary md:w-3 md:h-3" />
                        <span className="text-[6px] md:text-[8px] font-black uppercase text-black/60 truncate">
                          {res.parking ? "Parking" : "No"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-auto">
                      <button
                        onClick={() => {
                          console.log(res.mapsUrl);

                          if (window.parent && window.parent !== window) {
                            window.parent.postMessage(
                              {
                                type: "OPEN_EXTERNAL_URL",
                                data: { url: res.mapsUrl },
                              },
                              "*",
                            );
                          } else {
                            // fallback if not inside iframe
                            window.open(res.mapsUrl, "_blank", "noopener");
                          }
                        }}
                        className="w-full flex items-center justify-center gap-1 md:gap-3 bg-white hover:bg-primary hover:text-white text-black py-2 md:py-4 rounded-lg md:rounded-2xl font-black text-[7px] md:text-xs uppercase tracking-widest border-2 border-black neo-btn transition-all"
                      >
                        <NavIcon size={10} className="md:w-4 md:h-4" /> View
                        Location
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="flex flex-col items-center justify-center py-10 md:py-20 text-center bg-white border-2 md:border-4 border-black rounded-[24px] md:rounded-[40px] neo-shadow">
              <div className="w-12 h-12 md:w-20 md:h-20 bg-primary/10 border-2 md:border-4 border-black rounded-full flex items-center justify-center mb-4 md:mb-6 text-primary">
                <Search size={24} className="md:w-8 md:h-8" />
              </div>
              <h3 className="text-xl md:text-2xl font-black text-black uppercase tracking-tight">
                Zero Results found
              </h3>
              <p className="text-black/60 font-bold mt-2 text-xs md:text-base">
                Try searching for Indian, Italian, or Cafes in another Emirate!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
