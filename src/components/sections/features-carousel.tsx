"use client";
import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const FeaturesCarousel = () => {
  const features = [
    {
      id: 'situational-recommendations',
      title: '3 situational recommendations',
      subtitle: 'FOR EVERY VIBE',
      color: 'bg-[#FBCFE1]', 
      description: 'Are you working, on a date, or with family? We ask one simple question and give you 3 highly suitable places. No endless browsing required.',
      mainImage: 'https://framerusercontent.com/images/3qagTfcy987zODTJlMq8rgK2IO4.webp?width=1231&height=1230',
      floatingImages: [
        {
          url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/B78M0IdC6u4wmJdlwHrwDS7Ss-10.jpg',
          alt: 'Elegant dining in Dubai',
          className: 'absolute top-[10%] -left-[10%] w-[180px] h-[180px] rounded-[24px] border-[2px] border-black rotate-[-8deg] overflow-hidden neo-shadow hidden md:block'
        },
        {
          url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/r2k4Pm177d1uTwd03VSiPwXuDc-12.jpg',
          alt: 'Casual cafe vibe',
          className: 'absolute bottom-[15%] -right-[5%] w-[160px] h-[160px] rounded-[24px] border-[2px] border-black rotate-[10deg] overflow-hidden neo-shadow hidden md:block'
        }
      ]
    }
  ];

  return (
    <section className="relative w-full overflow-hidden flex flex-col items-center justify-center bg-[#0096D6] py-8 md:py-12 border-y-4 border-black">
      <div className="container px-4 relative h-full flex flex-col items-center">
        
        {/* Card Header */}
        <div className="mb-6 md:mb-10 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase leading-none drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            WHY <span className="bg-primary px-4 py-1 -rotate-1 inline-block border-2 border-black">UAE Eats</span>?
          </h2>
        </div>

        {/* Feature Card */}
        {features.map((feature) => (
          <div 
            key={feature.id}
            className={`relative w-full max-w-[900px] ${feature.color} rounded-[30px] md:rounded-[60px] border-4 border-black p-6 md:p-16 flex flex-col items-center justify-center text-center neo-shadow-lg`}
          >
            {/* Asset Layout */}
            <div className="relative w-full max-w-[400px] aspect-square mb-8 md:mb-12 flex items-center justify-center">
              <div className="relative w-full h-full z-10 border-4 border-black rounded-[24px] md:rounded-[40px] overflow-hidden bg-white neo-shadow-lg rotate-[2deg]">
                <Image 
                  src={feature.mainImage}
                  alt="UAE Restaurant Recommendations"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Floating stickers/photos */}
              {feature.floatingImages.map((img, idx) => (
                <div key={idx} className={img.className}>
                  <Image 
                    src={img.url}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
              
              <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 w-20 h-20 md:w-32 md:h-32 rotate-[15deg] hidden sm:block">
                 <div className="w-full h-full bg-primary rounded-full border-4 border-black flex flex-col items-center justify-center neo-shadow animate-bounce">
                    <Star className="text-white w-4 h-4 md:w-8 md:h-8 fill-white" />
                    <span className="font-black text-white text-[10px] md:text-xl uppercase">TOP 3!</span>
                 </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="max-w-[600px] space-y-4 md:space-y-6">
              <h3 className="text-2xl md:text-5xl font-black leading-[0.9] text-black uppercase">
                {feature.title} <br />
                <span className="text-lg md:text-3xl text-black/60">{feature.subtitle}</span>
              </h3>
              
              <p className="text-sm md:text-xl font-black text-black leading-tight uppercase tracking-tight">
                {feature.description}
              </p>
            </div>
          </div>
        ))}

        {/* Pagination Indicator Dots */}
        <div className="flex gap-3 mt-8 md:mt-16">
          <div className="w-4 h-4 md:w-6 md:h-6 rounded-full border-2 border-black bg-primary neo-shadow-sm"></div>
          <div className="w-4 h-4 md:w-6 md:h-6 rounded-full border-2 border-black bg-white"></div>
          <div className="w-4 h-4 md:w-6 md:h-6 rounded-full border-2 border-black bg-white"></div>
        </div>

      </div>
    </section>
  );
};

export default FeaturesCarousel;
