'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import { HERO_DATA, type HeroProductChip } from '@/data/landingData';

const FOLD_AT = 0.04; // Share of the handoff after which labels fold to icons and start to travel
const FIRST_CHIP_DELAY = 0.6;
const DRIFT_START = 2; // Labels are open by now
const SMALL_SCREEN_DRIFT = 0.25; // Below xl the labels sit close to the headline and edges, so they glide less

interface Offset {
  x: number;
  y: number;
  crossesText: boolean; // True below xl for labels above the headline: their way down runs behind the hero text
}

// The product's own logo, centred in a square of fixed size so every logo lines up
export function ChipIcon({ chip, className = 'grid' }: { chip: HeroProductChip; className?: string }) {
  return (
    <span className={`h-[37px] w-[38px] shrink-0 place-items-center ${className}`}>
      <Image src={chip.logo} alt="" width={64} height={64} loading="eager" className={`h-auto max-w-none ${chip.logoClass}`} />
    </span>
  );
}

interface FloatingChipProps {
  chip: HeroProductChip;
  index: number;
  progress: MotionValue<number>;
  drift: MotionValue<number>;
  offset: Offset;
  isFolded: boolean;
}

function FloatingChip({ chip, index, progress, drift, offset, isFolded }: FloatingChipProps) {
  const prefersReducedMotion = useReducedMotion();
  // All icons share one pace, so the group keeps its arrangement on the way down
  const travel = useTransform(progress, [FOLD_AT, 1], [0, 1]);
  // A faint see-through ground, so the hero's own colour and glow show through the label; it clears while the label folds, so only the bare logo travels
  const ground = useTransform(travel, [0, 0.08], ['rgba(255, 255, 255, 0.04)', `rgba(255, 255, 255, ${prefersReducedMotion ? 0.04 : 0})`]);
  // Sideways movement runs ahead of the fall, so icons swing clear of the text on a curved path
  const swing = useTransform(travel, (value) => 1 - (1 - value) ** 2);
  // The drift fades out as the travel grows, so every icon still lands exactly on its spot
  const x = useTransform(() => swing.get() * offset.x + (1 - swing.get()) * drift.get() * chip.drift.x);
  const y = useTransform(() => travel.get() * offset.y + (1 - travel.get()) * drift.get() * chip.drift.y);
  // Hides an icon while it passes behind the hero text and brings it back below the button
  const visibility = useTransform(travel, [0, 0.08, 0.7, 0.86], offset.crossesText ? [1, 0, 0, 1] : [1, 1, 1, 1]);
  const entranceDelay = FIRST_CHIP_DELAY + index * 0.08;

  return (
    <li data-chip-start className={`absolute -mt-[18px] ${chip.heroClass}`}>
      <motion.div style={{ x, y, opacity: visibility }}>
        <motion.div
          className="flex w-fit items-center"
          style={{ backgroundColor: ground }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: 'backOut', delay: entranceDelay }}
        >
          <ChipIcon chip={chip} />
          {/* The label opens after its icon has popped in, folds away on scroll and opens again on the way back up */}
          <motion.span
            className="overflow-hidden text-xs leading-6 whitespace-nowrap text-white sm:text-sm"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: isFolded ? 0 : 'auto', opacity: isFolded ? 0 : 1 }}
            transition={{ duration: 0.35, ease: 'easeInOut', delay: isFolded ? 0 : 0.05 }}
          >
            <span className="px-1.5" translate="no">
              {chip.name}
            </span>
          </motion.span>
        </motion.div>
      </motion.div>
    </li>
  );
}

interface FloatingProductsProps {
  stageRef: RefObject<HTMLDivElement | null>;
  progress: MotionValue<number>;
}

// Product labels that float in the hero and, tied to the scroll, land as icons beside the About statement
export default function FloatingProducts({ stageRef, progress }: FloatingProductsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const drift = useMotionValue(0);
  const [offsets, setOffsets] = useState<Offset[]>([]);
  const [isFolded, setIsFolded] = useState(true);

  useMotionValueEvent(progress, 'change', (latest) => setIsFolded(!prefersReducedMotion && latest > FOLD_AT));

  // Measures how far each label is from its landing spot, again whenever the layout changes size.
  // Not a layout effect: the parent's stageRef is only attached after this component's layout effects have run
  useEffect(() => {
    const stage = stageRef.current;
    const list = listRef.current;
    if (!stage || !list || prefersReducedMotion) return;

    const measure = () => {
      const landings = stage.querySelectorAll('[data-chip-landing]');
      const starts = list.querySelectorAll('[data-chip-start]');
      const isNarrow = !window.matchMedia('(min-width: 1280px)').matches;
      const headlineTop = stage.querySelector('h1')?.getBoundingClientRect().top ?? 0;
      setOffsets(
        Array.from(starts, (start, index) => {
          const from = start.getBoundingClientRect();
          const to = landings[index].getBoundingClientRect();
          return { x: to.left - from.left, y: to.top - from.top, crossesText: isNarrow && from.top < headlineTop };
        }),
      );
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stageRef, prefersReducedMotion]);

  // Opens the labels once their icons are in, unless the page was restored part way down
  useEffect(() => {
    const timer = window.setTimeout(
      () => setIsFolded(!prefersReducedMotion && progress.get() > FOLD_AT),
      (FIRST_CHIP_DELAY + 0.4) * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [progress, prefersReducedMotion]);

  // Labels glide outwards in two gentle steps after the entrance, then rest
  useEffect(() => {
    if (prefersReducedMotion) return;
    const reach = window.matchMedia('(min-width: 1280px)').matches ? 1 : SMALL_SCREEN_DRIFT;
    const glide = { type: 'spring', stiffness: 100, damping: 15, mass: 1 } as const;
    const firstStep = animate(drift, 0.75 * reach, { ...glide, delay: DRIFT_START });
    const secondStepTimer = window.setTimeout(() => animate(drift, reach, glide), (DRIFT_START + 3.6) * 1000);
    return () => {
      firstStep.stop();
      window.clearTimeout(secondStepTimer);
    };
  }, [drift, prefersReducedMotion]);

  return (
    <ul ref={listRef} aria-label="CodeMate AI products" className="pointer-events-none absolute inset-0">
      {HERO_DATA.chips.map((chip, index) => (
        <FloatingChip
          key={chip.name}
          chip={chip}
          index={index}
          progress={progress}
          drift={drift}
          offset={offsets[index] ?? { x: 0, y: 0, crossesText: false }}
          isFolded={isFolded}
        />
      ))}
    </ul>
  );
}
