import type { ReactNode } from 'react';
import styles from './Stack.module.css';

interface StackProps {
  active: string;
  items: { id: string; content: ReactNode }[];
}

// Lays every item in one grid cell, so the box keeps the tallest item's height and the page never jumps on a switch
export default function Stack({ active, items }: StackProps) {
  return (
    <div className={`grid ${styles.stack}`}>
      {items.map(({ id, content }) => (
        <div key={id} className={id === active ? styles.active : styles.hidden}>
          {content}
        </div>
      ))}
    </div>
  );
}
