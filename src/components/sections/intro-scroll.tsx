"use client";
import Image from 'next/image';

/**
 * IntroScroll Component
 * 
 * Clones the high-impact typography scroll section with interspersed action shots.
 * Adapted content: Finding UAE dining spots in 3 clicks.
 * 
 * Colors: 
 * - Background: #83E8A2 (Mint)
 * - Text: #004F3F (Dark Green)
 * 
 * Typography:
 * - Headlines: Outfit, 900, All-caps, High impact
 * - Subheader: Kalam, Hand-written style
 */

const IntroScroll = () => {
  // Assets mapped from the provided list to fit the "UAE dining/lifestyle" theme adaptive instruction
  const images = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/asdTVq5eB5kVUD6YXq9TX8LwkWg-4.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/AIzczk3gvJhgMHTQ0URn2fAyri8-5.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/0jlYoHSHgRVur8HQ9A4geAdDkg-6.webp",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/75zbzaCkMonr3FlE4QsbWsKEJgM-7.webp",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/87a48e41-86e3-4db2-87ea-c908e35fbc8f-maggie-app-com/assets/images/Cs4Q3UrszrYx8F7vZqwPXaT44-8.jpg"
  ];

  const h1Class = "font-display font-[900] text-[clamp(48px,10vw,140px)] leading-[0.9] uppercase tracking-[-0.04em] text-[#004F3F]";
  const neoShadowClass = "shadow-[4px_4px_0px_0px_#004F3F] md:shadow-[6px_6px_0px_0px_#004F3F]";

  return (
    <section 
      id="intro-block" 
      className="relative w-full bg-[#83E8A2] py-[80px] md:py-[120px] lg:py-[200px] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="container px-5 md:px-10 flex flex-col items-center gap-2 md:gap-4 max-w-[1440px]">
        
        {/* Row 1: FIND ... IMAGE ... BEST */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 w-full">
          <h1 className={h1Class}>FIND</h1>
          <div className={`w-[100px] h-[75px] md:w-[180px] md:h-[130px] lg:w-[240px] lg:h-[170px] relative rounded-[20px] md:rounded-[40px] border-[2px] md:border-[3px] border-[#004F3F] overflow-hidden rotate-[-3deg] flex-shrink-0 ${neoShadowClass}`}>
            <Image 
              src={images[0]} 
              alt="Lifestyle" 
              fill 
              className="object-cover"
            />
          </div>
          <h1 className={h1Class}>THE BEST</h1>
        </div>

        {/* Row 2: UAE DINING */}
        <div className="w-full flex justify-center">
          <h1 className={`${h1Class} text-center`}>UAE DINING</h1>
        </div>

        {/* Row 3: IMAGE ... SPOTS ... IMAGE */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 w-full">
          <div className={`w-[80px] h-[60px] md:w-[140px] md:h-[105px] lg:w-[180px] lg:h-[135px] relative rounded-[20px] md:rounded-[40px] border-[2px] md:border-[3px] border-[#004F3F] overflow-hidden rotate-[5deg] flex-shrink-0 ${neoShadowClass}`}>
            <Image 
              src={images[1]} 
              alt="Dining" 
              fill 
              className="object-cover"
            />
          </div>
          <h1 className={h1Class}>SPOTS</h1>
          <div className={`w-[80px] h-[60px] md:w-[140px] md:h-[105px] lg:w-[180px] lg:h-[135px] relative rounded-[20px] md:rounded-[40px] border-[2px] md:border-[3px] border-[#004F3F] overflow-hidden rotate-[-5deg] flex-shrink-0 ${neoShadowClass}`}>
            <Image 
              src={images[2]} 
              alt="UAE Vibe" 
              fill 
              className="object-cover"
            />
          </div>
        </div>

        {/* Row 4: FASTER */}
        <div className="w-full flex justify-center">
          <h1 className={h1Class}>FASTER</h1>
        </div>

        {/* Row 5: THAN ... IMAGE ... YOU CAN */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 w-full">
          <h1 className={h1Class}>THAN</h1>
          <div className={`w-[100px] h-[100px] md:w-[150px] md:h-[150px] lg:w-[200px] lg:h-[200px] relative rounded-[20px] md:rounded-[40px] border-[2px] md:border-[3px] border-[#004F3F] overflow-hidden flex-shrink-0 ${neoShadowClass}`}>
            <Image 
              src={images[3]} 
              alt="Speed" 
              fill 
              className="object-cover"
            />
          </div>
          <h1 className={h1Class}>YOU CAN</h1>
        </div>

        {/* Row 6: SAY THE WORD */}
        <div className="w-full flex justify-center">
          <h1 className={`${h1Class} text-center`}>SAY THE WORD</h1>
        </div>

        {/* Row 7: HUNGRY */}
        <div className="w-full flex justify-center">
          <h1 className={h1Class}>HUNGRY</h1>
        </div>

        {/* Row 8: IN ... IMAGE ... 3 CLICKS */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 w-full">
          <h1 className={h1Class}>IN</h1>
          <h1 className={h1Class}>ONLY</h1>
          <div className={`w-[100px] h-[75px] md:w-[160px] md:h-[120px] lg:w-[220px] lg:h-[165px] relative rounded-[20px] md:rounded-[40px] border-[2px] md:border-[3px] border-[#004F3F] overflow-hidden rotate-[3deg] flex-shrink-0 ${neoShadowClass}`}>
            <Image 
              src={images[4]} 
              alt="Action" 
              fill 
              className="object-cover"
            />
          </div>
          <h1 className={h1Class}>3 CLICKS</h1>
        </div>

        {/* Handwritten Tagline */}
        <div className="mt-12 md:mt-24">
          <h3 className="font-handwritten text-[clamp(24px,4vw,32px)] leading-[1.2] text-[#004F3F] text-center">
            Bon appétit!
          </h3>
        </div>
      </div>
    </section>
  );
};

export default IntroScroll;
