"use client";
import React from 'react';
import Image from 'next/image';

const MissionStatement = () => {
  const assets = {
    cup: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/jUdZbwWAmoBbZpQc7WEl6S5msJ4-13.png",
    banana: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/GZOhFgR5dysM1RuUPInzn1UrxhM-14.png",
    dummy: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/loUEM33JRo28O2ymGqfo55OcXv4-15.png",
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-8 md:py-12 border-y-4 border-black flex flex-col items-center justify-center text-center">
      {/* Decorative Floating Sticker Icons */}
      
      {/* Top Left: Coffee */}
      <div className="absolute left-[10%] top-[15%] sticker-tilt-left hidden md:flex flex-col items-center">
        <Image 
          src={assets.cup} 
          alt="Coffee icon" 
          width={60} 
          height={60} 
          className="object-contain"
        />
        <span className="font-handwritten text-[18px] text-black mt-2 rotate-2">get the caffeine</span>
      </div>

      {/* Top Right: Dates/Snacks */}
      <div className="absolute right-[15%] top-[20%] sticker-tilt-right hidden md:flex flex-col items-center">
        <Image 
          src={assets.banana} 
          alt="Fruit icon" 
          width={70} 
          height={70} 
          className="object-contain"
        />
        <span className="font-handwritten text-[18px] text-black mt-2 -rotate-2">hidden gems</span>
      </div>

      {/* Bottom Left: Vibe */}
      <div className="absolute left-[8%] bottom-[20%] sticker-tilt-left hidden md:flex flex-col items-center">
        <div className="w-[80px] h-[80px] bg-primary rounded-full neo-shadow border-2 border-black mb-2" />
        <span className="font-handwritten text-[18px] text-black">perfect lighting</span>
      </div>

      {/* Main Content Area */}
      <div className="container relative z-10 max-w-[1100px] px-6">
        <h2 className="text-3xl md:text-8xl font-black text-black mb-4 md:mb-10 uppercase leading-[0.9] tracking-tighter">
          OUR MISSION IS TO<br />
          KILL DINING<br />
          <span className="bg-primary text-white px-2 md:px-4 py-1 -rotate-1 inline-block border-2 md:border-4 border-black">DECISION FATIGUE</span>
        </h2>
        
        <p className="max-w-[700px] mx-auto text-black font-display font-black text-base md:text-[32px] leading-[1.1] uppercase tracking-tight">
          Because finding where to eat shouldn't be another thing on your to-do list.
        </p>

        {/* Mascot Indicator */}
        <div className="mt-8 md:mt-12 flex justify-center">
          <div className="w-16 h-16 md:w-[100px] md:h-[100px] bg-secondary border-4 border-black rounded-[24px] md:rounded-[40px] neo-shadow flex items-center justify-center p-4">
            <div className="w-full h-full bg-black rounded-[12px] md:rounded-[20px] opacity-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionStatement;
