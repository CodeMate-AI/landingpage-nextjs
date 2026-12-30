'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { AboutTopic } from '@/data/landingData';
import { instrumentSerif } from '@/lib/fonts';
import styles from './TopicWord.module.css';

const FIRST_CHANGE_SECONDS = 2; // Lets the statement finish its entrance before the words start to change
const STAGGER_SECONDS = 0.15;

// Coloured round icon, sized in em so it follows the statement text on every screen
export function TopicDisc({ icon, discClass, iconClass }: Pick<AboutTopic, 'icon' | 'discClass' | 'iconClass'>) {
  return (
    <span aria-hidden="true" className={`inline-grid size-[1.24em] shrink-0 place-items-center rounded-full ${discClass}`}>
      <img src={icon} alt="" className={`h-auto ${iconClass}`} />
    </span>
  );
}

// Highlighted phrase that keeps cross-fading between italic and upright, with its icon sliding along behind it.
// The box always keeps the wider style's width, so the change never moves or rewraps the text around it
export default function TopicWord({ topic, index, trailing }: { topic: AboutTopic; index: number; trailing?: ReactNode }) {
  const italicRef = useRef<HTMLSpanElement>(null);
  const uprightRef = useRef<HTMLSpanElement>(null);
  const [shifts, setShifts] = useState({ italic: 0, upright: 0 });

  // Measures both styles once the serif has loaded; kept in em so it stays right at every text size
  useEffect(() => {
    let isActive = true;
    document.fonts.ready.then(() => {
      if (!isActive || !italicRef.current || !uprightRef.current) return;
      const fontSize = parseFloat(getComputedStyle(italicRef.current).fontSize);
      const italicWidth = italicRef.current.offsetWidth;
      const uprightWidth = uprightRef.current.offsetWidth;
      const boxWidth = Math.max(italicWidth, uprightWidth);
      setShifts({ italic: (italicWidth - boxWidth) / fontSize, upright: (uprightWidth - boxWidth) / fontSize });
    });
    return () => {
      isActive = false;
    };
  }, []);

  const motionVars = {
    '--start-delay': `${FIRST_CHANGE_SECONDS + index * STAGGER_SECONDS}s`,
    '--italic-shift': `${shifts.italic}em`,
    '--upright-shift': `${shifts.upright}em`,
  } as CSSProperties;

  return (
    <span style={motionVars} className={`${instrumentSerif.className} inline-flex items-center gap-[0.19em] text-[1.05em] tracking-normal text-white`}>
      <span className="inline-grid justify-items-start *:col-start-1 *:row-start-1">
        <span ref={italicRef} className={`italic ${styles.italic}`}>{topic.text}</span>
        <span ref={uprightRef} aria-hidden="true" className={styles.upright}>{topic.text}</span>
      </span>
      <span className={`inline-flex items-center ${styles.disc}`}>
        <TopicDisc {...topic} />
        {trailing}
      </span>
    </span>
  );
}
