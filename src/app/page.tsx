'use client';

import React, { useState, useRef } from 'react';
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import HeroStage from '@/components/landing/hero/HeroStage';
import ToolboxSection from '@/components/landing/ToolboxSection';
import ProductTabsSection from '@/components/landing/ProductTabsSection';
import DevBoxTeaser from '@/components/landing/devbox/DevBoxTeaser'; // Still Dev Box teaser between Toolbox and ProductTabs; the film moved to /devbox
import { useLenis } from '@/hooks/use-lenis';
import { ARROW_CURSOR } from '@/lib/cursor';
import SocialProofSection from '@/components/landing/SocialProofSection';
import EnterpriseArchitectureSection from '@/components/landing/EnterpriseArchitectureSection';
import WatchActionSection from '@/components/landing/WatchActionSection';

// Preserved for future re-activation
import Achivements from '@/components/achivements';
import MediaPresence from '@/components/media-presence';

function Page() {
  const footerRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  // A ref, not state: this changes on every scrolled frame and must not re-render the page
  const lastScrollRef = useRef(0);
  const [isArrowV, setIsArrowV] = useState(false);
  const [isArrow, setIsArrow] = useState(false);

  // Lenis smooth scroll, shared with the /devbox page
  useLenis();

  // Main page scroll progress for scroll-to-top arrow indicator
  const { scrollYProgress: MYProg } = useScroll({
    target: mainRef,
    offset: ['start start', 'end start'],
  });

  useMotionValueEvent(MYProg, 'change', (latest) => {
    // 1. Arrow visibility (show after 5% scroll)
    setIsArrowV(latest >= 0.05);

    // 2. Scroll direction tracking (arrow orientation)
    setIsArrow(latest >= lastScrollRef.current);
    lastScrollRef.current = latest;
  });

  const handleArrow = () => {
    if (isArrow) {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div
      style={{
        cursor: ARROW_CURSOR, // Shared with the /devbox page
      }}
      ref={mainRef}
      className="relative bg-zinc-950"
    >
      {/* Floating scroll-to-top / scroll-to-bottom arrow button */}
      <AnimatePresence>
        {isArrowV && (
          <motion.div
            initial={{ opacity: 0, filter: 'blur(20px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(20px)' }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-7 right-7 z-9999999999"
          >
            <motion.div
              onClick={handleArrow}
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.1 }}
              aria-label="Scroll to top or bottom"
              role="button"
              className="hidden lg:flex cursor-pointer justify-center items-center size-10 rounded-full bg-[#EDEADE]/90 text-black shadow-lg"
            >
              <motion.svg
                animate={{ rotate: isArrow ? 180 : 0 }}
                transition={{ duration: 0.4 }}
                xmlns="http://www.w3.org/2000/svg"
                width={30}
                height={30}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="icon icon-tabler icons-tabler-outline icon-tabler-arrow-narrow-up"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M12 5l0 14" />
                <path d="M16 9l-4 -4" />
                <path d="M8 9l4 -4" />
              </motion.svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      {/* ========================================================================= */}
      {/* HERO AND ABOUT: product labels travel from one to the other on scroll     */}
      {/* ========================================================================= */}
      <HeroStage />

      {/* ========================================================================= */}
      {/* TOOLBOX SECTION                                                           */}
      {/* ========================================================================= */}
      <ToolboxSection />

      {/* ========================================================================= */}
      {/* CODEMATE DEV BOX: still teaser linking to the full film on /devbox         */}
      {/* ========================================================================= */}
      <DevBoxTeaser />

      {/* ========================================================================= */}
      {/* PRODUCT TABS SHOWCASE                                                     */}
      {/* ========================================================================= */}
      <ProductTabsSection />

      {/* ========================================================================= */}
      {/* SOCIAL PROOF & METRICS                                                    */}
      {/* ========================================================================= */}
      <SocialProofSection />

      {/* ========================================================================= */}
      {/* ENTERPRISE ARCHITECTURE & JOURNEY                                         */}
      {/* ========================================================================= */}
      <EnterpriseArchitectureSection />

      {/* ========================================================================= */}
      {/* WATCH CODEMATE IN ACTION                                                  */}
      {/* ========================================================================= */}
      <WatchActionSection />

      {/* ========================================== */}
      {/* UI SECTION: ACHIEVEMENTS & STATISTICS (COMMENTED OUT) */}
      {/* ========================================== */}
      {/* <Achivements /> */}

      {/* ========================================== */}
      {/* UI SECTION: MEDIA PRESENCE (COMMENTED OUT) */}
      {/* ========================================== */}
      {/* <MediaPresence /> */}

      <div ref={footerRef}>
        {/* ========================================== */}
        {/* UI SECTION: PAGE FOOTER                   */}
        {/* ========================================== */}
        <Footer />
      </div>
    </div>
    </MotionConfig>
  );
}

export default Page;
