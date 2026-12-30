import { Montserrat, Inter, Manrope, Instrument_Serif } from 'next/font/google';
import localFont from 'next/font/local';

export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

// Text face of the home hero, the About section and the navbar
export const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
});

// Display face for the hero headline and the italic phrases of the About statement
export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

// Forma DJR Display local font configuration with preloading and fallback metrics
export const formaDJRDisplay = localFont({
  src: '../app/fonts/formadjrdisplay-regular.woff2',
  variable: '--font-forma-djr',
  weight: '400',
  style: 'normal',
  display: 'swap',
});
