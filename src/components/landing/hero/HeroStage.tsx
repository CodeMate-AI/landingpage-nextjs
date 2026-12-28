'use client';

import { useRef } from 'react';
import { useScroll, useSpring } from 'framer-motion';
import { manrope } from '@/lib/fonts';
import AboutSection from './AboutSection';
import FloatingProducts from './FloatingProducts';
import HeroSection from './HeroSection';

// Holds the hero and the About section together, because the product labels travel from one to the other
export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  // Runs from the top of the page until the hero has almost left the screen, so the icons hang nearly still while it slides away
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end 10%'] });
  // Trails the scroll slightly, so the icons glide and settle softly instead of moving in lockstep with the page
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 22, mass: 0.6 });

  return (
    <div ref={stageRef} className={`${manrope.className} relative overflow-x-clip bg-[#121212]`}>
      {/* Above the About section, so labels stay visible while they cross into it */}
      <div ref={heroRef} className="relative z-10">
        <HeroSection />
        <FloatingProducts stageRef={stageRef} progress={progress} />
      </div>
      <AboutSection />
    </div>
  );
}
