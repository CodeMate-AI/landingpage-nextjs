'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
// import HairlineFigure from '@/components/hairline/HairlineFigure';
import { scrollCarouselByCard } from '@/lib/carousel';
// Shared section padding keeps the gap between home page sections uniform
import { SECTION_PY } from '@/lib/section-spacing';
import { PRODUCT_TABS_DATA, ProductTabItem } from '@/data/landingData';

const TABS = PRODUCT_TABS_DATA.tabs;
const longest = (values: string[]) => values.reduce((a, b) => (b.length > a.length ? b : a), '');
const ALL_CARDS = TABS.flatMap((tab) => tab.cards);
const LONGEST_CARD_TITLE = longest(ALL_CARDS.map((card) => card.title));
const LONGEST_CARD_DESCRIPTION = longest(ALL_CARDS.map((card) => card.description));
const tabButtonId = (id: string) => `product-tab-${id}`;

const HEADLINE_CLASS = 'text-2xl sm:text-3xl md:text-4xl lg:text-[36px] xl:text-[42px] 2xl:text-[46px] lg:leading-[54px] font-semibold min-h-[34px] sm:min-h-[44px] lg:min-h-0 lg:whitespace-nowrap';
const LABEL_CLASS = 'text-white/60 text-sm sm:text-base lg:text-[22px] lg:leading-[28px] font-normal tracking-wide';
const DESCRIPTION_CLASS = 'text-white/90 text-sm sm:text-base lg:text-[15px] lg:leading-[24px] font-normal text-left max-w-[500px] lg:max-w-none min-h-[40px] sm:min-h-[44px] lg:min-h-[50px]';
const CARD_TITLE_CLASS = 'text-white text-base sm:text-lg lg:text-[22px] lg:leading-[26px] font-medium tracking-tight min-h-[22px] sm:min-h-[26px] lg:min-h-[32px]';
const CARD_DESCRIPTION_CLASS = 'text-[#868686] text-xs sm:text-[14px] lg:text-[15px] lg:leading-[22px] font-normal leading-relaxed min-h-[36px] sm:min-h-[44px] lg:min-h-[66px]';

export default function ProductTabsSection() {
  const [activeTabId, setActiveTabId] = useState<string>('work');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLElement>(null);

  // Active tab data lookup from dynamic data source
  const currentTab: ProductTabItem =
    PRODUCT_TABS_DATA.tabs.find((tab) => tab.id === activeTabId) ||
    PRODUCT_TABS_DATA.tabs[0];

  // Update boundary state for slider buttons
  const checkScrollBoundaries = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  }, []);

  // Reset scroll position and update boundaries when active tab changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    // Keep the active tab visible when the tab bar overflows on small screens
    const list = tabListRef.current;
    const activeButton = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (list && activeButton) {
      list.scrollTo({ left: activeButton.offsetLeft - (list.clientWidth - activeButton.offsetWidth) / 2, behavior: 'smooth' });
    }

    // After the outgoing cards' 350ms exit, so this reads the new tab's cards
    const timer = setTimeout(checkScrollBoundaries, 450);
    return () => clearTimeout(timer);
  }, [activeTabId, checkScrollBoundaries]);

  // Keep the slider buttons correct when the layout changes size
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(checkScrollBoundaries);
    observer.observe(el);
    return () => observer.disconnect();
  }, [checkScrollBoundaries]);

  // Standard tab keyboard pattern: arrows and Home/End move between tabs
  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = TABS.length - 1;
    const nextIndex: Record<string, number> = {
      ArrowRight: index === lastIndex ? 0 : index + 1,
      ArrowLeft: index === 0 ? lastIndex : index - 1,
      Home: 0,
      End: lastIndex,
    };
    const target = nextIndex[event.key];
    if (target === undefined) return;

    event.preventDefault();
    setActiveTabId(TABS[target].id);
    document.getElementById(tabButtonId(TABS[target].id))?.focus();
  };

  // Handle smooth scroll clicks: 1 full card step on mobile, tablet, and desktop
  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) scrollCarouselByCard(scrollContainerRef.current, direction);
  };

  // Header, cards and tab switcher sit 40px apart (28px from 768px to 1279px, where card text wraps taller) so the section fits one screen
  return (
    <section
      id="features"
      aria-label="CodeMate Product Details"
      className={`relative w-full bg-[#0C0C0E] text-white flex flex-col items-center box-border overflow-hidden ${SECTION_PY} px-4 sm:px-8 md:px-10 lg:px-12 xl:px-[90px] gap-6 sm:gap-8 md:gap-7 xl:gap-10 scroll-mt-24 sm:scroll-mt-24 lg:scroll-mt-28`}
    >
      {/* ========================================================================= */}
      {/* Product Header (Responsive Left / Right layout with Navigation Controls)  */}
      {/* ========================================================================= */}
      <div className="w-full max-w-[1740px] flex flex-col lg:flex-row justify-start lg:justify-between items-start lg:items-start gap-3 sm:gap-4 lg:gap-6 pb-1 xl:pb-0 min-h-[190px] sm:min-h-[148px] lg:min-h-0">
          {/* Left Block: Product Label + Headline */}
          <div className="flex flex-col items-start gap-1 sm:gap-1.5 max-w-[760px] lg:max-w-none w-full lg:w-auto min-h-[68px] sm:min-h-[76px] lg:min-h-0">
            <div className="grid w-full">
            {TABS.map((tab) => (
              <div key={tab.id} aria-hidden="true" className="invisible lg:hidden [grid-area:1/1] flex flex-col gap-1 sm:gap-1.5">
                <span className={LABEL_CLASS}>{tab.productLabel}</span>
                <div className={HEADLINE_CLASS}>{tab.headline}</div>
              </div>
            ))}
            <AnimatePresence mode="wait">
              <motion.div
                key={`header-left-${currentTab.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="[grid-area:1/1] flex flex-col items-start gap-1 sm:gap-1.5 w-full"
              >
                <span translate="no" className="text-white/60 text-sm sm:text-base lg:text-[22px] lg:leading-[28px] font-normal tracking-wide">
                  {currentTab.productLabel}
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[36px] xl:text-[42px] 2xl:text-[46px] lg:leading-[54px] font-semibold bg-linear-to-b from-white via-white/90 to-[#9CA3AF] bg-clip-text text-transparent min-h-[34px] sm:min-h-[44px] lg:min-h-0 lg:whitespace-nowrap">
                  {currentTab.headline}
                </h2>
              </motion.div>
            </AnimatePresence>
            </div>
          </div>

          {/* Right Block: Description + Slider Controls */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-end lg:items-end justify-between w-full lg:w-auto gap-2.5 sm:gap-4 lg:gap-3 lg:max-w-[480px] xl:max-w-[540px] shrink-0">
            <div className="w-full min-h-[50px] sm:min-h-[48px] lg:min-h-[54px] flex items-start sm:items-end lg:items-start lg:pt-[34px]">
              <div className="grid w-full">
              {TABS.map((tab) => (
                <p key={tab.id} aria-hidden="true" className={`invisible lg:hidden [grid-area:1/1] ${DESCRIPTION_CLASS}`}>{tab.description}</p>
              ))}
              <AnimatePresence mode="wait">
                <motion.p
                  key={`header-desc-${currentTab.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className={`[grid-area:1/1] ${DESCRIPTION_CLASS}`}
                >
                  {currentTab.description}
                </motion.p>
              </AnimatePresence>
              </div>
            </div>

            {/* Slider Navigation Arrow Buttons: Pinned to right-hand side on mobile, matching original desktop placement */}
            <div className="w-full sm:w-auto lg:w-auto flex justify-end items-center gap-2 pt-0.5 sm:pt-1 shrink-0">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                disabled={!canScrollLeft}
                aria-label="Previous cards"
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border transition-all duration-200 ${canScrollLeft
                    ? 'border-white/20 bg-[#141A21] text-white hover:bg-white/10 hover:border-white/40 cursor-pointer active:scale-95'
                    : 'border-white/5 bg-white/2 text-white/20 cursor-not-allowed'
                  }`}
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                disabled={!canScrollRight}
                aria-label="Next cards"
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border transition-all duration-200 ${canScrollRight
                    ? 'border-white/20 bg-[#141A21] text-white hover:bg-white/10 hover:border-white/40 cursor-pointer active:scale-95'
                    : 'border-white/5 bg-white/2 text-white/20 cursor-not-allowed'
                  }`}
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Horizontal Product Carousel Track (Swipeable, Scrollable, Keyboardable)  */}
        {/* ========================================================================= */}
        <div className="w-full max-w-[1740px] relative min-h-[270px] sm:min-h-[310px] lg:min-h-[368px]">
          <div
            ref={scrollContainerRef}
            id="product-tab-panel"
            role="tabpanel"
            aria-labelledby={tabButtonId(currentTab.id)}
            tabIndex={0}
            onScroll={checkScrollBoundaries}
            className="w-full flex flex-row items-stretch gap-5 sm:gap-6 lg:gap-8 overflow-x-auto scroll-smooth py-1 2xl:py-0 px-0 sm:px-1 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [touch-action:pan-x_pan-y] overscroll-x-contain snap-x snap-mandatory"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`carousel-track-${currentTab.id}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="flex flex-row items-stretch gap-5 sm:gap-6 lg:gap-8 w-full"
              >
                {currentTab.cards.map((card, idx) => (
                  <article
                    key={card.id || `card-${idx}`}
                    data-carousel-card
                    className="group flex flex-col items-start gap-2.5 sm:gap-4 w-full min-w-full sm:min-w-0 sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-64px)/3)] shrink-0 transition-transform duration-300 snap-start"
                  >
                    {/* Media Container: Background+Border+Shadow */}
                    <div className="relative w-full aspect-video bg-[#121216] border border-white/6 rounded-[12px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.35)] overflow-hidden transition-all duration-300 group-hover:border-white/15">
                      {/*
                        Animated SVGs (HairlineFigure) commented out in favor of product images:
                        card.figure ? (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <HairlineFigure
                              name={card.figure}
                              className="h-full max-w-full scale-[1.15]"
                              style={{
                                '--hairline-plate': '#121216',
                                '--hairline-hi': '#F4F6FA',
                                '--hairline-edge': '#8B8F99',
                                '--hairline-mid': '#50525A',
                                '--hairline-lo': '#34363D',
                                '--hairline-stroke': '1',
                              } as React.CSSProperties}
                            />
                          </div>
                        ) : null
                      */}
                      {/* unoptimized preserves 100% lossless fidelity without Next.js downsampling */}
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        unoptimized
                        className={`${
                          card.imageFit === 'fill' ? 'object-fill' : 'object-contain'
                        } object-center transition-none`}
                      />
                    </div>

                    {/* Card Content Details */}
                    <div className="w-full flex flex-col items-start gap-1 sm:gap-2 px-1 sm:px-2">
                      <div className="grid w-full">
                        <div aria-hidden="true" className={`invisible lg:hidden [grid-area:1/1] ${CARD_TITLE_CLASS}`}>{LONGEST_CARD_TITLE}</div>
                        <h3 className={`[grid-area:1/1] ${CARD_TITLE_CLASS}`}>{card.title}</h3>
                      </div>
                      <div className="grid w-full">
                        <p aria-hidden="true" className={`invisible lg:hidden [grid-area:1/1] ${CARD_DESCRIPTION_CLASS}`}>{LONGEST_CARD_DESCRIPTION}</p>
                        <p className={`[grid-area:1/1] ${CARD_DESCRIPTION_CLASS}`}>{card.description}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* Tab Switcher Navigation Controls (rounded-full pill container and buttons) */}
        {/* ========================================================================= */}
        <div className="w-full max-w-[1740px] flex justify-center px-1 pt-2 sm:pt-4 md:pt-6 xl:pt-0">
          <nav
            ref={tabListRef}
            role="tablist"
            aria-label="CodeMate Products Navigation"
            className="relative inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/70 p-1.5 shadow-xl backdrop-blur-xl max-w-full overflow-x-auto scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [touch-action:pan-x_pan-y]"
          >
            {TABS.map((tab, tabIndex) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  id={tabButtonId(tab.id)}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, tabIndex)}
                  aria-selected={isActive}
                  aria-controls="product-tab-panel"
                  tabIndex={isActive ? 0 : -1}
                  role="tab"
                  className={`relative shrink-0 select-none whitespace-nowrap rounded-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${isActive
                      ? 'text-black font-semibold'
                      : 'bg-transparent text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-product-tab-pill"
                      className="absolute inset-0 bg-white rounded-[40px] shadow-lg"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10" translate="no">{tab.tabName}</span>
                </button>
              );
            })}
          </nav>
        </div>
    </section>
  );
}
