'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ENTERPRISE_ARCHITECTURE_DATA } from '@/data/landingData';
// Shared section padding keeps the gap between home page sections uniform
import { SECTION_PY } from '@/lib/section-spacing';
import EnterpriseDiagram from './EnterpriseDiagrams';

// The SDLC group is drawn as a left-to-right pipeline; the other groups are diagram cards
const PIPELINE_GROUP_ID = 'group-toolbox';

// Official product logos; scale and height match the Toolbox section so each mark has the same visual weight
const ITEM_LOGOS: Record<string, { src: string; scale?: string; height?: number }> = {
  'codemate-work': { src: '/logos/brand/codemate-work-logo.png', height: 21 },
  'codemate-build': { src: '/logos/brand/codemate-build-logo.png', scale: 'scale-[2.1]' },
  'codemate-cora': { src: '/logos/brand/codemate-cora-logo.png', scale: 'scale-[1.15]' },
  'cora-cli': { src: '/logos/brand/codemate-cora-logo.png', scale: 'scale-[1.15]' },
  'pr-review-agent': { src: '/logos/brand/codemate-pr-review-logo.svg', scale: 'scale-[0.75]' },
};

// Category title shared by every group so the three groups read as one system
const GROUP_TITLE_CLASS =
  'font-(family-name:--font-inter) text-white font-medium text-xl sm:text-2xl lg:text-[22px] 2xl:text-[26px] leading-snug tracking-tight';

export default function EnterpriseArchitectureSection() {
  return (
    <section
      aria-label="Enterprise Architecture and Acceleration Showcase"
      className={`relative w-full bg-[#000000] text-white flex flex-col items-center box-border overflow-hidden ${SECTION_PY} px-4 sm:px-6 lg:px-6 xl:px-8 2xl:px-[90px] gap-8 sm:gap-10 lg:gap-[48px] 2xl:gap-[60px] isolate`}
    >
      {/* ========================================================================= */}
      {/* Headline: From Legacy Systems to Next-Gen Apps                            */}
      {/* ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        // Left-aligned on every screen, like the page's other section headings
        className="z-10 w-full max-w-[1740px] flex flex-col items-start text-left"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] lg:leading-[68px] font-medium text-white tracking-tight text-balance text-left max-w-[1362px]">
          <span className="block">{ENTERPRISE_ARCHITECTURE_DATA.titlePrefix}</span>
          {/* Second line opens with the brand in blue, then what it does */}
          <span className="block">
            <span
              translate="no"
              className="bg-linear-to-b from-[#00BFFF] to-[#1E90FF] bg-clip-text text-transparent font-semibold"
            >
              {ENTERPRISE_ARCHITECTURE_DATA.titleHighlight}
            </span>
            {ENTERPRISE_ARCHITECTURE_DATA.titleSuffix}
          </span>
        </h2>
      </motion.div>

      {/* ========================================================================= */}
      {/* Groups: ledger rows, with the SDLC group drawn as a pipeline              */}
      {/* ========================================================================= */}
      <div className="w-full max-w-[1740px] z-10">
        {ENTERPRISE_ARCHITECTURE_DATA.groups.map((group, groupIdx) => {
          const isPipeline = group.id === PIPELINE_GROUP_ID;
          // Diagram columns: four capabilities fit two per row on tablet, three deployment options one row from sm
          const columnsClass = group.columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4';

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 * groupIdx }}
              // The last group drops its bottom padding so the section's own padding alone sets the gap to the next section
              className="w-full flex flex-col gap-6 sm:gap-8 py-6 sm:py-8 lg:py-10 last:pb-0"
            >
              <h3 className={GROUP_TITLE_CLASS}>{group.category}</h3>

              {isPipeline ? (
                // Vertical timeline on mobile and tablet, horizontal pipeline from lg
                <ol className="relative flex flex-col gap-2 lg:grid lg:grid-cols-5 lg:gap-0 list-none p-0 m-0">
                  <span
                    aria-hidden="true"
                    className="absolute left-[27px] top-[27px] bottom-[27px] w-px bg-white/18 lg:hidden"
                  >
                    {/* Pulse runs down the timeline, first stage to last */}
                    <span className="sdlc-pulse-y" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute left-[10%] right-[10%] top-[27px] h-px bg-white/18 hidden lg:block"
                  >
                    {/* Pulse runs left to right along the pipeline, first stage to last */}
                    <span className="sdlc-pulse-x" />
                  </span>
                  {group.items.map((item, step) => {
                    const logo = ITEM_LOGOS[item.id];
                    return (
                      <li
                        key={item.id}
                        className="group relative flex items-start gap-4 py-2 lg:py-0 lg:px-3 lg:flex-col lg:items-center lg:text-center min-w-0"
                      >
                        {/* Solid node sits over the connector line; it lifts 2px on hover */}
                        <span className="relative z-10 grid size-[54px] shrink-0 place-items-center rounded-full border border-white/20 bg-[#0b0b0d] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0">
                          {/* Ring flashes when the pulse reaches this stage; --step sets when */}
                          <span aria-hidden="true" className="sdlc-ring" style={{ '--step': step } as React.CSSProperties} />
                          {logo && (
                            <Image
                              src={logo.src}
                              alt=""
                              width={28}
                              height={logo.height ?? 28}
                              quality={95}
                              sizes="56px"
                              // Fixed box keeps the logo inside the circle; the scale only enlarges its transparent padding
                              className={`object-contain ${logo.height ? 'h-[21px] w-7' : 'size-7'} ${logo.scale ?? ''}`}
                            />
                          )}
                        </span>
                        <div className="flex flex-col gap-1.5 min-w-0 pt-1 lg:pt-0 lg:max-w-[190px]">
                          <h4 className="text-white font-semibold text-base sm:text-lg lg:text-[16px] xl:text-[17px] 2xl:text-[19px] leading-snug tracking-tight">
                            {item.title}
                          </h4>
                          <p className="text-white/55 text-sm 2xl:text-[15px] leading-relaxed">
                            {item.subtitle}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <ul className={`grid grid-cols-1 ${columnsClass} gap-3 sm:gap-4 lg:gap-5 list-none p-0 m-0`}>
                  {group.items.map((item) => (
                    <li
                      key={item.id}
                      className="group flex flex-col gap-5 min-w-0 p-5 2xl:p-6 rounded-xl border border-white/10 bg-white/[0.02] transition-[transform,border-color] duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-white/20"
                    >
                      {/* Hairline figure pictures the item; the 5:4 slot matches its 400x320 stage so every card in a row lines up */}
                      <div className="aspect-[5/4] w-full">
                        <EnterpriseDiagram id={item.id} />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <h4 className="text-white font-semibold text-base sm:text-lg lg:text-[17px] 2xl:text-[19px] leading-snug tracking-tight">
                          {item.title}
                        </h4>
                        <p className="text-white/55 text-sm 2xl:text-[15px] leading-relaxed">
                          {item.subtitle}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
