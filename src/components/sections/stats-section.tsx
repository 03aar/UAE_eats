"use client";
import React from 'react';

const StatsSection: React.FC = () => {
  return (
    <section className="bg-white py-8 md:py-12 overflow-hidden border-t-4 border-black">
      <div className="container mx-auto px-5">
        <div className="flex flex-col items-center justify-center text-black">
          
          {/* Staggered Main Heading */}
          <div className="w-full max-w-[1200px] flex flex-col space-y-[-0.1em] md:space-y-[-0.2em]">
            
            {/* Row 1: MORE */}
            <div className="flex justify-start">
              <h1 className="text-[clamp(40px,15vw,260px)] font-black leading-[0.85] tracking-[-0.05em] uppercase m-0">
                MORE
              </h1>
            </div>

            {/* Row 2: THAN */}
            <div className="flex justify-center md:pl-[20%]">
              <h1 className="text-[clamp(40px,15vw,260px)] font-black leading-[0.85] tracking-[-0.05em] uppercase m-0 text-primary">
                THAN
              </h1>
            </div>

            {/* Row 3: 10000 */}
            <div className="flex justify-end pr-[5%]">
              <h1 className="text-[clamp(40px,15vw,260px)] font-black leading-[0.85] tracking-[-0.05em] uppercase m-0">
                10,000
              </h1>
            </div>
          </div>

          {/* Subheading Adaptation */}
          <div className="mt-8 md:mt-16 w-full max-w-[800px] text-left md:ml-[10%]">
            <h2 className="text-[clamp(20px,4vw,56px)] font-black leading-[1.1] tracking-tight uppercase mb-4 md:mb-6">
              RESTAURANTS AND HIDDEN GEMS ACROSS THE UAE.
            </h2>
            
            <div className="mt-6 md:mt-8 flex items-center gap-4">
              <div className="w-12 h-[2px] bg-black"></div>
              <h3 className="font-handwritten text-primary text-[20px] md:text-[32px]">
                UAE Eats has you covered
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
