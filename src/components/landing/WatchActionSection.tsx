'use client';

import React from 'react';
import { motion } from 'framer-motion';
import VideoEmbed from '@/components/video';
import { WATCH_ACTION_DATA } from '@/data/landingData';
// Shared section padding keeps the gap between home page sections uniform
import { SECTION_PY } from '@/lib/section-spacing';

export default function WatchActionSection() {
  return (
    <section
      id="watch-action"
      aria-label="Watch CodeMate in Action"
      className={`relative w-full bg-[#000000] text-white flex flex-col items-center justify-center box-border ${SECTION_PY} px-4 sm:px-8 2xl:px-[80px] gap-8 sm:gap-10 2xl:gap-[40px] overflow-hidden`}
    >
      {/* ========================================================================= */}
      {/* Title: Watch CodeMate in Action                                           */}
      {/* ========================================================================= */}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] lg:leading-[60px] font-semibold text-center tracking-tight max-w-[850px] z-10"
      >
        <span className="bg-linear-to-b from-[#FFFFFF] to-[#B0B8C6] bg-clip-text text-transparent">
          {WATCH_ACTION_DATA.titlePrefix}
        </span>
        <span translate="no" className="bg-linear-to-b from-[#00BFFF] to-[#1E90FF] bg-clip-text text-transparent">
          {WATCH_ACTION_DATA.titleHighlight}
        </span>
        <span className="bg-linear-to-b from-[#FFFFFF] to-[#B0B8C6] bg-clip-text text-transparent">
          {WATCH_ACTION_DATA.titleSuffix}
        </span>
      </motion.h2>

      {/* ========================================================================= */}
      {/* Static Video Container                                                    */}
      {/* ========================================================================= */}
      <div className="relative w-full flex items-center justify-center my-1 sm:my-2 2xl:my-0">
        {/* Plain rounded card like a media cover: no border, glow or heavy shadow; the player fills it */}
        {/* Medium width, also capped so a 16:9 card plus the heading (about 240px) fits within one screen height */}
        <div className="relative w-full max-w-[min(900px,calc((100svh-240px)*16/9))] aspect-video rounded-2xl sm:rounded-[24px] overflow-hidden bg-zinc-950 z-10">
          <VideoEmbed title={WATCH_ACTION_DATA.title} />
        </div>
      </div>

      {/* ========================================================================= */}
      {/* Subtitle / Descriptive Copy                                               */}
      {/* ========================================================================= */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 0.7, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="text-white/70 text-sm sm:text-base lg:text-[16px] lg:leading-[26px] font-normal text-center max-w-[932px] px-4 leading-relaxed z-10"
      >
        {WATCH_ACTION_DATA.description}
      </motion.p>
    </section>
  );
}
