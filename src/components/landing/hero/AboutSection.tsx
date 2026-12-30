'use client';

import { useRef, type ReactNode } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { ABOUT_DATA, HERO_DATA } from '@/data/landingData';
import { ChipIcon } from './FloatingProducts';
import TopicWord, { TopicDisc } from './TopicWord';

const { topics, developers, commitment, adaptability, countries } = ABOUT_DATA;
const mutedWords = `${ABOUT_DATA.statementLineOne} ${ABOUT_DATA.statementLineTwo}`.split(' ');
const lineOneLength = ABOUT_DATA.statementLineOne.split(' ').length;
const STAT_VALUE = 'text-[42px] leading-none font-medium tracking-[-0.01em] sm:text-[50px]';

// Fades and lifts one word when the statement scrolls into view, a beat after the word before it
function RevealWord({ index, className, children }: { index: number; className?: string; children: ReactNode }) {
  return (
    <motion.span
      className={`inline-block ${className ?? ''}`}
      variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
    >
      {children}
    </motion.span>
  );
}

function Statement() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isOnScreen = useInView(headingRef);

  return (
    // The text shrinks below 360px so the longest phrase and its icon still fit on one line
    <motion.h2
      ref={headingRef}
      data-running={isOnScreen}
      id="about-heading"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      className="mx-auto text-center text-[min(27px,7.5vw)] leading-[1.45] font-medium tracking-[-0.02em] text-[#9ca1ac]/70 sm:text-[34px] xl:text-[40px]"
    >
      {mutedWords.map((word, index) => (
        <span key={index}>
          {/* On wide screens the first line ends after "within your" */}
          {index === lineOneLength && <br className="hidden xl:block" />}
          <RevealWord index={index}>{word}</RevealWord>{' '}
        </span>
      ))}
      {topics.map((topic, index) => (
        <span key={topic.text}>
          <RevealWord index={mutedWords.length + index} className="align-middle whitespace-nowrap">
            <TopicWord topic={topic} index={index} trailing={topic.after === ',' && ','} />
          </RevealWord>{' '}
          {topic.after === '&' && <RevealWord index={mutedWords.length + index}>&amp;</RevealWord>}{' '}
        </span>
      ))}
    </motion.h2>
  );
}

// Raises one stat card into place, a beat after the card before it
const cardMotion = {
  hidden: { opacity: 0, y: 90 },
  shown: (index: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const, delay: index * 0.15 } }),
};

function StatCards() {
  return (
    <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }} className="grid w-full gap-3 text-white md:grid-cols-2 lg:h-[356px] lg:grid-cols-3">
      <motion.div variants={cardMotion} custom={0} className="relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-xl p-4 lg:min-h-0">
        <Image src="/home/stat-developers.webp" alt="" fill sizes="(min-width: 1025px) 640px, 100vw" className="object-cover object-left" />
        <div className="relative flex flex-col gap-7 rounded-[14px] bg-[#121212] px-6 py-5">
          <p className={STAT_VALUE}>{developers.value}</p>
          <p className="text-sm leading-[25px] font-light">{developers.label}</p>
        </div>
      </motion.div>

      <motion.div variants={cardMotion} custom={1} className="flex min-h-[300px] flex-col justify-between gap-8 rounded-xl bg-[linear-gradient(131deg,rgba(59,130,246,0.2)_4%,rgba(2,73,188,0.2)_96%)] px-5 py-6 lg:min-h-0">
        <div className="flex flex-col gap-2">
          <p className="text-sm leading-[25px]">{commitment.label}</p>
          <p className={STAT_VALUE}>{commitment.value}</p>
        </div>
        <div className="flex flex-col gap-3">
          <div aria-hidden="true" className="flex -space-x-6 text-[42px]">
            {[topics[2], topics[0], topics[1], topics[3]].map((topic) => (
              <TopicDisc key={topic.text} {...topic} />
            ))}
          </div>
          <blockquote className="max-w-[330px] text-base leading-6">&ldquo;{commitment.quote}&rdquo;</blockquote>
        </div>
      </motion.div>

      <motion.div variants={cardMotion} custom={2} className="flex flex-col gap-3 md:col-span-2 md:flex-row lg:col-span-1 lg:flex-col">
        <div className="flex min-h-[200px] flex-1 flex-col justify-between rounded-xl bg-[#3b82f6]/40 px-[30px] py-6 lg:min-h-0 lg:flex-[223]">
          <div className="flex flex-col gap-2">
            <p className="text-sm leading-[25px]">{adaptability.label}</p>
            <p className={STAT_VALUE}>{adaptability.value}</p>
          </div>
          <p className="text-[17px] leading-7">{adaptability.detail}</p>
        </div>
        <div className="flex min-h-[121px] flex-1 items-center justify-between rounded-xl bg-white px-5 lg:min-h-0 lg:flex-[121]">
          <p className="text-sm text-black">{countries.label}</p>
          <p className={`${STAT_VALUE} text-[#3b82f6]`}>{countries.value}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Second home section: what CodeMate understands, with the hero's product icons landing around it, then the key numbers
export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="mx-auto flex max-w-[1440px] flex-col items-center gap-20 px-5 pt-24 pb-16 sm:px-8 xl:px-16 xl:pt-40 xl:pb-[100px]"
    >
      {/* The section label fades in just before the statement starts */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 text-lg leading-6 font-light text-[#9ca1ac] sm:text-xl"
      >
        <img src="/home/label-dot.svg" alt="" />
        {ABOUT_DATA.label}
      </motion.p>
      <div className="relative w-full max-w-[1312px]">
        <div className="mx-auto max-w-[1043px]">
          <Statement />
        </div>
        {/* Landing spots for the hero labels, matched to them by order; their own icons show only when motion is reduced */}
        {HERO_DATA.chips.map((chip) => (
          <span key={chip.name} data-chip-landing aria-hidden="true" className={`absolute h-[37px] w-[38px] ${chip.aboutClass}`}>
            <ChipIcon chip={chip} className="hidden motion-reduce:grid" />
          </span>
        ))}
      </div>
      <StatCards />
    </section>
  );
}
