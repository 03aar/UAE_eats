"use client";
"use client";
import React from 'react';

const StoryTeaser = () => {
  return (
    <section 
      className="w-full flex justify-center items-center px-5 py-[80px] md:py-[120px] bg-mint"
      style={{ backgroundColor: '#83E8A2' }}
    >
      <div 
        className="w-full max-w-[1440px] flex flex-col items-center justify-center relative overflow-hidden"
        style={{
          backgroundColor: '#FBCFE1',
          borderRadius: '40px',
          minHeight: '400px',
          padding: '60px 20px',
          border: '2.5px solid #004F3F'
        }}
      >
        {/* Soft Pink Background Container */}
        <div className="flex flex-col items-center justify-end w-full h-full gap-6 mt-auto">
          
          {/* Handwritten Text */}
          <div className="flex flex-col items-center">
            <h3 
              className="font-handwritten text-[#004F3F] text-[24px] md:text-[32px] lowercase text-center opacity-90"
              style={{ 
                fontFamily: 'var(--font-handwritten)',
                transform: 'rotate(-1deg)'
              }}
            >
              Learn more about our story
            </h3>
          </div>

          {/* READ MORE Button */}
          <a 
            href="/about"
            className="group relative inline-flex items-center justify-center bg-[#FFFB99] px-8 py-3 rounded-full border-[2.5px] border-[#004F3F] neo-shadow transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            style={{
              textDecoration: 'none'
            }}
          >
            <span 
              className="font-display font-black text-[14px] md:text-[16px] text-[#004F3F] tracking-wider uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              READ MORE
            </span>
          </a>
        </div>

        {/* Decorative elements - subtle positioning to match the sticker book vibe */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
             {/* Note: This section is primarily the pink block transition, 
                 additional floating assets from the "Mission" or "About" 
                 sections often overlap here in the original site's parallax. */}
        </div>
      </div>
    </section>
  );
};

export default StoryTeaser;
