"use client";

import Link from "next/link";
import { UtensilsCrossed, Instagram, Twitter, Facebook, Mail, Phone, MapPin, Globe, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

  const Footer = () => {
    return (
      <footer className="relative z-10 pt-8 md:pt-12 pb-6 md:pb-8">
        <div className="container px-4">
          {/* Main Footer Card */}
          <div className="bg-white border-4 md:border-8 border-black rounded-[30px] md:rounded-[60px] p-6 md:p-12 neo-shadow-lg mb-6 md:mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-16">
              {/* Brand Col */}
              <div className="lg:col-span-4 flex flex-col gap-4 md:gap-8">
                <Link href="/" className="flex items-center gap-2 md:gap-3 group w-fit">
                  <div className="w-10 h-10 md:w-14 md:h-14 bg-primary border-2 md:border-4 border-black rounded-lg md:rounded-2xl flex items-center justify-center text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-6 transition-transform">
                    <UtensilsCrossed size={20} className="md:w-8 md:h-8" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-black text-xl md:text-4xl tracking-tighter text-black uppercase leading-none">
                      UAE <span className="text-primary">Eats</span>
                    </span>
                    <span className="text-[6px] md:text-[10px] font-black uppercase tracking-[0.3em] text-black/40">Premium Discovery</span>
                  </div>
                </Link>
                <p className="text-black/80 text-sm md:text-xl leading-tight font-black uppercase tracking-tight">
                  The most comprehensive data set of UAE eateries. From local hidden gems to the world's most luxurious landmarks.
                </p>
                <div className="flex gap-2 md:gap-4">
                  {[Instagram, Twitter, Facebook, Globe].map((Icon, idx) => (
                    <motion.a
                      key={idx}
                      href="#"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-2xl bg-white border-2 md:border-4 border-black flex items-center justify-center text-black hover:bg-primary hover:text-white transition-all neo-btn"
                    >
                      <Icon size={16} className="md:w-6 md:h-6" />
                    </motion.a>
                  ))}
                </div>
              </div>
  
              {/* Emirates Links */}
              <div className="lg:col-span-2 hidden md:block">
                <h4 className="font-black text-[10px] md:text-xs mb-4 md:mb-8 uppercase tracking-[0.3em] text-primary">EMIRATES</h4>
                <ul className="flex flex-col gap-2 md:gap-4">
                  {["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "RAK", "Fujairah", "UAQ"].map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-black/60 hover:text-primary transition-colors text-[10px] md:text-xs font-black uppercase tracking-widest flex items-center gap-2 md:gap-3 group">
                        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
  
              {/* Quick Links */}
              <div className="lg:col-span-2 hidden md:block">
                <h4 className="font-black text-[10px] md:text-xs mb-4 md:mb-8 uppercase tracking-[0.3em] text-primary">QUICK LINKS</h4>
                <ul className="flex flex-col gap-2 md:gap-4">
                    {["Explore", "Our Story", "For Partners", "Contact", "Careers"].map((link) => (
                      <li key={link}>
                        <Link href={link === "Explore" ? "/explore" : "#"} className="text-black/60 hover:text-primary transition-colors text-[10px] md:text-xs font-black uppercase tracking-widest flex items-center gap-2 md:gap-3 group">
                          <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                          {link}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
  
              {/* Newsletter */}
              <div className="lg:col-span-4 flex flex-col gap-4 md:gap-8">
                <div className="p-6 md:p-10 rounded-[20px] md:rounded-[40px] bg-muted/30 border-2 md:border-4 border-black neo-shadow">
                  <h4 className="font-black text-lg md:text-2xl mb-2 md:mb-4 text-black uppercase tracking-tight leading-none">JOIN THE FOODIES</h4>
                  <p className="text-black/40 text-[8px] md:text-xs mb-4 md:mb-8 font-black uppercase tracking-widest">Get the best local spots in your inbox every Thursday.</p>
                  <div className="flex flex-col gap-3 md:gap-4">
                    <input
                      type="email"
                      placeholder="EMAIL ADDRESS"
                      className="bg-white border-2 md:border-4 border-black rounded-lg md:rounded-2xl px-4 md:px-6 py-3 md:py-5 text-black text-[10px] md:text-sm outline-none focus:bg-white transition-all placeholder:text-black/20 font-black uppercase"
                    />
                    <button className="bg-primary text-white py-3 md:py-5 rounded-lg md:rounded-2xl font-black text-[10px] md:text-sm uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 md:gap-3 border-2 md:border-4 border-black neo-btn hover:-rotate-1">
                      SUBSCRIBE <ArrowRight size={16} className="md:w-5 md:h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          {/* Bottom Bar */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-8 py-6 md:py-8 px-6 md:px-12 bg-black rounded-[20px] md:rounded-[30px] text-[6px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white text-center md:text-left">
                <p>© 2026 UAE Eats. BUILT FOR THE EMIRATES.</p>
                <div className="flex gap-4 md:gap-10">
              <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
              <Link href="#" className="hover:text-primary transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    );
  };

export default Footer;
