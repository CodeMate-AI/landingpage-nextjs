'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { HERO_DATA } from '@/data/landingData';
import { instrumentSerif } from '@/lib/fonts';

const WORD_GAP_SECONDS = 0.1;
const italicWords = HERO_DATA.titleItalic.split(' ');
const regularWords = HERO_DATA.titleRegular.split(' ');
// The text under the headline starts once the last headline word is on its way in
const headlineEnd = (italicWords.length + regularWords.length) * WORD_GAP_SECONDS;

// The ampersand turns from italic to upright once, just after the headline is in place
function Ampersand() {
  const turn = { duration: 0.3, delay: headlineEnd + 0.8 };
  return (
    <span className="inline-grid justify-items-center *:col-start-1 *:row-start-1">
      <motion.span initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={turn}>&amp;</motion.span>
      <motion.span aria-hidden="true" className="not-italic" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={turn}>&amp;</motion.span>
    </span>
  );
}

// One headline line whose words fade in and rise one after another
function HeadlineLine({ words, startIndex, className }: { words: string[]; startIndex: number; className?: string }) {
  return (
    <span className={`block ${className ?? ''}`}>
      {words.map((word, index) => (
        <span key={word}>
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: (startIndex + index) * WORD_GAP_SECONDS }}
          >
            {word === '&' ? <Ampersand /> : word}
          </motion.span>{' '}
        </span>
      ))}
    </span>
  );
}

// Home hero: centred headline, one line of copy and the download button over two blue glows
export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex h-svh max-h-[900px] min-h-[700px] items-center justify-center px-5 sm:px-8"
    >
      {/* The glows are clipped here rather than on the section, so the product labels can leave the hero.
          The layer runs on below the hero, so the lower glow fades out instead of ending in a hard line */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -bottom-60 overflow-hidden">
        <img src="/home/hero-glow.svg" alt="" className="absolute -top-[570px] left-1/2 max-w-none -translate-x-1/2" />
        <div className="absolute bottom-60 left-1/2 h-[100px] w-[323px] -translate-x-1/2 bg-[#3b82f6]/50 blur-[122px]" />
      </div>

      <div className="relative z-20 flex max-w-[688px] flex-col items-center gap-7 pt-8 text-center sm:gap-8 sm:pt-0">
        <div className="flex flex-col gap-4">
          <h1
            id="hero-heading"
            className={`${instrumentSerif.className} text-[clamp(2.5rem,11.4vw,4.25rem)] leading-[1.13] tracking-[-0.02em] text-white`}
          >
            <HeadlineLine words={italicWords} startIndex={0} className="italic" />
            <HeadlineLine words={regularWords} startIndex={italicWords.length} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: headlineEnd }}
            className="text-base leading-[1.55] text-pretty text-[#ced9e7] sm:text-lg sm:leading-7"
          >
            {HERO_DATA.description}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: headlineEnd + 0.15 }}
        >
          <Link
            href={HERO_DATA.ctaLink}
            className="group inline-flex items-center gap-2 rounded-full border-[0.5px] border-[#4f8ef4] p-1 pl-6 text-lg text-white transition-[background-color,scale] duration-200 hover:bg-[#3b82f6]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef4] active:scale-[0.98] sm:text-xl"
          >
            {HERO_DATA.ctaText}
            {/* On hover the arrow leaves through the top right while its copy enters from the bottom left */}
            <span aria-hidden="true" className="relative size-12 overflow-hidden rounded-full bg-[#3b82f6] sm:size-[54px]">
              <span className="absolute inset-0 grid place-items-center transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-full motion-safe:group-hover:-translate-y-full">
                <img src="/home/icon-arrow.svg" alt="" className="-rotate-45" />
              </span>
              <span className="absolute inset-0 grid -translate-x-full translate-y-full place-items-center transition-transform duration-300 ease-out motion-safe:group-hover:translate-0">
                <img src="/home/icon-arrow.svg" alt="" className="-rotate-45" />
              </span>
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
