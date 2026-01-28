"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, UtensilsCrossed, ArrowRight, Star, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AddVenueModal from "./add-venue-modal";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Discovery", href: "/explore" },
    { label: "Trending", href: "/#trending" },
    { label: "Partners", href: "/#partners" },
  ];

  return (
    <>
      <nav
        className={`fixed top-2 md:top-4 left-2 md:left-4 right-2 md:right-4 z-[100] transition-all duration-500`}
      >
        <div 
          className={`container flex items-center justify-between border-2 md:border-4 border-black rounded-[24px] md:rounded-[32px] transition-all duration-500 ${
            scrolled 
              ? "bg-white py-2 md:py-3 neo-shadow-lg" 
              : "bg-white/90 py-3 md:py-4 neo-shadow"
          }`}
        >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-1.5 md:gap-3 group">
              <motion.div 
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="w-8 h-8 md:w-12 md:h-12 bg-primary border-2 md:border-4 border-black rounded-lg md:rounded-2xl flex items-center justify-center text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-6 transition-transform"
              >
                <UtensilsCrossed size={16} className="md:w-6 md:h-6" />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-display font-black text-lg md:text-2xl tracking-tighter text-black leading-none">
                  UAE <span className="text-primary">Eats</span>
                </span>
                <span className="text-[5px] md:text-[8px] font-black uppercase tracking-[0.3em] text-black/40">Premium Discovery</span>
              </div>
            </Link>
  
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-12">
            <div className="flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-xs font-black uppercase tracking-widest text-black/60 hover:text-primary transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-white text-black px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest border-4 border-black neo-btn flex items-center gap-2"
              >
                <Plus size={16} /> Add Venue
              </button>
                <Link
                  href="/explore"
                  className="bg-primary text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest border-4 border-black neo-btn hover:-rotate-1 transition-all"
                >
                  Find Places
                </Link>
            </div>
          </div>
  
          {/* Mobile Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="w-10 h-10 flex items-center justify-center bg-white border-2 border-black rounded-xl text-black"
            >
              <Plus size={20} />
            </button>
            <button
              className="w-10 h-10 flex items-center justify-center bg-muted/30 border-2 border-black rounded-xl text-black"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
  
        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="fixed top-20 left-2 right-2 bg-white border-2 md:border-4 border-black rounded-[24px] md:rounded-[40px] neo-shadow-lg p-6 md:p-10 z-[110] lg:hidden"
            >
              <div className="flex flex-col gap-6 md:gap-8">
                {navLinks.map((link, idx) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-2xl md:text-3xl font-black uppercase tracking-tight text-black hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="h-px bg-black/10 w-full" />
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsAddModalOpen(true);
                  }}
                  className="w-full text-center bg-white text-black py-4 rounded-xl md:rounded-[24px] font-black text-base md:text-xl uppercase tracking-widest border-2 md:border-4 border-black neo-btn"
                >
                  Add Venue
                </button>
                  <Link
                    href="/explore"
                    className="w-full text-center bg-primary text-white py-4 rounded-xl md:rounded-[24px] font-black text-base md:text-xl uppercase tracking-widest border-2 md:border-4 border-black neo-btn"
                    onClick={() => setIsOpen(false)}
                  >
                    Find Places
                  </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AddVenueModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </>
  );
};

export default Navigation;
