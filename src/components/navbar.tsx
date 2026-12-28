'use client'
import React, { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, Menu, X } from 'lucide-react';
import { FaXTwitter, FaLinkedin, FaInstagram } from "react-icons/fa6";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/app/utils/cn';
import { manrope } from '@/lib/fonts';

type MenuId = 'products' | 'company' | 'resources';

interface NavLink {
  name: string;
  href: string;
  logo?: string;
  logoClass?: string; // Evens out logos drawn at different sizes inside their files
}

interface NavMenu {
  label: string;
  groups: { heading?: string; links: NavLink[] }[];
}

const DOCS_URL = 'https://docs.codemate.ai/';
const LOGIN_URL = 'https://app.codemate.ai';
const PARTNERSHIPS_URL = '/partnerships/hp'; // HP is the only partnership page that is live
const CORA_LOGO = '/logos/brand/codemate-cora-logo.png';

// Dropdown content, shared by the desktop bar and the mobile drawer
const MENUS: Record<MenuId, NavMenu> = {
  products: {
    label: 'Products',
    groups: [
      {
        heading: 'Web-Application',
        links: [
          { name: 'Work', href: 'https://app.codemate.ai/work', logo: '/logos/brand/codemate-work-logo.png' },
          { name: 'Build', href: 'http://build.codemate.ai/', logo: '/logos/brand/codemate-build-logo.png', logoClass: 'scale-[1.5]' },
        ],
      },
      { heading: 'VS Code Extension', links: [{ name: 'CORA', href: '/download', logo: CORA_LOGO }] },
      { heading: 'Command Line', links: [{ name: 'Cora CLI', href: '/download', logo: CORA_LOGO }] },
      { heading: 'JetBrains Plugin', links: [{ name: 'CORA', href: 'https://plugins.jetbrains.com/plugin/29932-cora', logo: CORA_LOGO }] },
    ],
  },
  company: {
    label: 'Company',
    groups: [{ links: [{ name: 'Achievements', href: '/achievements' }, { name: 'Media', href: '/media' }] }],
  },
  resources: {
    label: 'Resources',
    groups: [{ links: [{ name: 'Blogs', href: '/blog' }, { name: 'Community', href: '/community' }] }],
  },
};

const NAV_ITEM = 'text-[15px] leading-6 xl:text-base xl:leading-6 whitespace-nowrap transition-colors duration-200 hover:text-white focus-visible:text-white';

// Links to other sites open in a new tab; pages of this site use the router
function MenuAnchor({ href, className, onClick, children }: { href: string; className?: string; onClick?: () => void; children: React.ReactNode }) {
  if (href.startsWith('/')) {
    return <Link href={href} className={className} onClick={onClick}>{children}</Link>;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>{children}</a>;
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  // router.push('/') does nothing when already on '/', so on the home page the logo scrolls back to the top instead
  const goHome = () => {
    // The home page's Lenis instance overrides native scrolling, so scroll through it when it exists
    if (pathname === '/') {
      const lenis = (window as any).__lenis;
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    else router.push('/');
  };

  // Instantly resets window and Lenis scroll to top before navigating to download
  const handleNavToDownload = () => {
    if (typeof window !== 'undefined') {
      if ((window as any).__lenis) {
        (window as any).__lenis.scrollTo(0, { immediate: true });
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  };

  const [isNBack, setIsNBack] = useState(false);
  const [isMenu, setMenu] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [isCompact, setIsCompact] = useState(false);

  const toggleMenu = (id: MenuId) => setOpenMenu((current) => (current === id ? null : id));

  // Closes every menu after a link is picked; the download page also has to open at its top
  const handleMenuLink = (href: string) => {
    setOpenMenu(null);
    setMenu(false);
    if (href === '/download') handleNavToDownload();
  };

  // Prevent background scrolling and pause smooth scroll while mobile hamburger menu is open
  useEffect(() => {
    if (typeof document === 'undefined') return;

    if (isMenu) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalDocOverflow = document.documentElement.style.overflow;
      const originalTouchAction = document.body.style.touchAction;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';

      // Pause Lenis smooth scroll if instance is registered
      if ((window as any).__lenis) {
        (window as any).__lenis.stop();
      }

      // Prevent touchmove and wheel gestures outside of the scrollable drawer
      const preventBackgroundScroll = (e: TouchEvent | WheelEvent) => {
        const target = e.target;
        const element = target instanceof Element ? target : null;
        if (!element?.closest('[data-lenis-prevent]')) {
          e.preventDefault();
        }
      };

      window.addEventListener('touchmove', preventBackgroundScroll, { passive: false });
      window.addEventListener('wheel', preventBackgroundScroll, { passive: false });

      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalDocOverflow;
        document.body.style.touchAction = originalTouchAction;
        if ((window as any).__lenis) {
          (window as any).__lenis.start();
        }
        window.removeEventListener('touchmove', preventBackgroundScroll);
        window.removeEventListener('wheel', preventBackgroundScroll);
      };
    }
  }, [isMenu]);

  // Track window scroll for navbar positioning
  const { scrollY } = useScroll();

  // Detect when user starts scrolling to move navbar to top and compact with hysteresis to avoid boundary flutter
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsNBack(latest >= 10);
    if (latest > 70) {
      setIsCompact(true);
      setOpenMenu(null);
    } else if (latest < 30) {
      setIsCompact(false);
    }
  });

  // One desktop dropdown: opens on hover, click or keyboard, and sits right under its button
  const renderDesktopMenu = (id: MenuId) => {
    const { label, groups } = MENUS[id];
    const isOpen = openMenu === id;
    return (
      <div className="relative" onMouseEnter={() => setOpenMenu(id)}>
        <button
          type="button"
          aria-haspopup="true"
          aria-expanded={isOpen}
          onClick={() => toggleMenu(id)}
          className={cn(NAV_ITEM, 'flex cursor-pointer items-center gap-1', isOpen && 'text-white')}
        >
          {label}
          <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform duration-200', isOpen && 'rotate-180')} />
        </button>

        {isOpen && (
          // The top padding bridges the gap to the button, so the pointer never leaves the menu on its way down
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full -left-4 w-58 pt-3"
          >
            <div className="flex flex-col gap-3 rounded-2xl bg-zinc-900 px-2 py-3 text-white shadow-2xl">
              {groups.map((group, index) => (
                <div key={group.heading ?? index}>
                  {group.heading && <div className="mb-1 px-3 text-left text-sm opacity-50">{group.heading}</div>}
                  {group.links.map((link) => (
                    <MenuAnchor
                      key={link.name}
                      href={link.href}
                      onClick={() => handleMenuLink(link.href)}
                      className="group flex items-center gap-3 rounded-lg px-3 py-2 opacity-70 transition-all duration-200 hover:bg-white/10 hover:opacity-100 focus-visible:opacity-100"
                    >
                      {link.logo && <img src={link.logo} alt="" className={cn('size-5 object-contain', link.logoClass)} />}
                      <span translate="no">{link.name}</span>
                    </MenuAnchor>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    );
  };

  // One expandable group in the mobile drawer
  const renderMobileMenu = (id: MenuId, number: string) => {
    const { label, groups } = MENUS[id];
    const isOpen = openMenu === id;
    return (
      <div className="flex flex-col gap-2">
        <button type="button" aria-expanded={isOpen} onClick={() => toggleMenu(id)} className="flex cursor-pointer items-center justify-between leading-none">
          <span className="flex gap-2">
            <span className="MenuText uppercase">{label}</span>
            <span className="mt-1 text-[3vw] text-[#00FFFF] opacity-60">{number}</span>
          </span>
          <ChevronUp aria-hidden="true" className={cn('mr-3 size-5 opacity-60 transition-transform duration-200', !isOpen && 'rotate-180')} />
        </button>

        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.3 }} className="mt-4 mr-5 flex flex-col gap-3 overflow-hidden">
            {groups.map((group, index) => (
              <div key={group.heading ?? index}>
                {group.heading && <div className="mb-1 text-lg font-semibold opacity-70 md:text-[1.35rem]">{group.heading}</div>}
                {group.links.map((link) => (
                  <MenuAnchor
                    key={link.name}
                    href={link.href}
                    onClick={() => handleMenuLink(link.href)}
                    className="flex min-h-11 items-center gap-3 text-base opacity-70 active:opacity-100 md:text-[1.15rem]"
                  >
                    {link.logo && <img src={link.logo} alt="" className={cn('size-5 object-contain md:size-7', link.logoClass)} />}
                    <span translate="no">{link.name}</span>
                  </MenuAnchor>
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    );
  };

  // One plain link in the mobile drawer
  const renderMobileLink = (label: string, href: string, number: string) => (
    <MenuAnchor href={href} onClick={() => handleMenuLink(href)} className="flex gap-2">
      <span className="MenuText">{label}</span>
      <span className="mt-1 text-[3vw] text-[#00FFFF] opacity-60">{number}</span>
    </MenuAnchor>
  );

  return (
    <div>
      {/* ========================================== */}
      {/* UI SECTION: DESKTOP TOP NAVIGATION         */}
      {/* Gives way to the floating pill on scroll   */}
      {/* ========================================== */}
      <header
        className={cn(
          manrope.className,
          "hidden lg:block fixed inset-x-0 top-0 z-999999 px-6 pt-6 xl:px-10 transition-all duration-300 ease-out",
          isCompact ? "invisible opacity-0 -translate-y-6 pointer-events-none" : "opacity-100 translate-y-0"
        )}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-[1279px] items-center justify-between"
        >
          <button type="button" onClick={goHome} aria-label="CodeMate AI home" className="cursor-pointer">
            <img src="/logos/brand/codemate-logo.svg" alt="" className="h-auto w-[150px]" />
          </button>

          <nav
            aria-label="Main"
            className="flex items-center gap-5 text-[#a2a6ad] xl:gap-8"
            onMouseLeave={() => setOpenMenu(null)}
            onKeyDown={(e) => { if (e.key === 'Escape') setOpenMenu(null); }}
          >
            {renderDesktopMenu('products')}
            {renderDesktopMenu('company')}
            <Link href={PARTNERSHIPS_URL} className={NAV_ITEM}>Partnerships</Link>
            {renderDesktopMenu('resources')}
            <Link href="/contact" className={NAV_ITEM}>Contact Us</Link>
          </nav>

          <div className="flex items-center gap-3 text-[15px] leading-6 text-white xl:text-base xl:leading-6">
            <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap transition-opacity hover:opacity-70">
              <span translate="no">CodeMate</span> Docs
            </a>
            <span aria-hidden="true" className="h-[30px] w-px bg-white/15" />
            <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#3b82f6] px-6 py-2 transition-colors hover:bg-[#2563eb]">
              Login
            </a>
          </div>
        </motion.div>
      </header>

      {/* ========================================== */}
      {/* UI SECTION: SCROLLED FLOATING PILL NAVBAR */}
      {/* Drops in from top to bottom on scroll      */}
      {/* Universal across mobile, iPad, and desktop*/}
      {/* ========================================== */}
      <AnimatePresence>
        {isCompact && !isMenu && (
          <motion.div
            key="scrolled-floating-pill-navbar"
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -70, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 30,
              mass: 0.8,
            }}
            className="fixed top-3 inset-x-0 mx-auto z-999999999 flex justify-center items-center pointer-events-none px-4"
          >
            <div
              style={{
                background: 'rgba(16, 21, 32, 0.92)',
                boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
              }}
              className={cn(manrope.className, "pointer-events-auto flex w-full max-w-[348px] items-center justify-between rounded-full pl-3.5 pr-2 py-2 sm:pl-4 border border-[#3b82f6]/30")}
            >
              {/* CodeMate Icon Mark */}
              <div
                onClick={goHome}
                className="flex items-center justify-center cursor-pointer shrink-0 pl-1 h-6 w-auto"
              >
                <img
                  src="/logos/brand/codemate-icon.svg"
                  alt="CodeMate AI Logo"
                  className="h-6 w-auto max-h-6 object-contain cursor-pointer transition-transform duration-200 hover:scale-105"
                  style={{ maxHeight: '24px', height: '24px', width: 'auto' }}
                />
              </div>

              {/* Login keeps the pill's right end; the wide gap between the two follows the design */}
              <div className="flex items-center gap-1">
                {/* Phones and tablets have no other menu once scrolled, so the pill carries the menu button there */}
                <button type="button" onClick={() => setMenu(true)} aria-label="Open menu" className="-my-2 grid size-11 cursor-pointer place-items-center text-white lg:hidden">
                  <Menu aria-hidden="true" className="size-5 sm:size-6" />
                </button>
                <a
                  href={LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full bg-[#3b82f6] px-5 py-1.5 text-sm text-white transition-colors hover:bg-[#2563eb] sm:px-6 sm:py-2 sm:text-base"
                >
                  Login
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================== */}
      {/* UI SECTION: MOBILE NAVIGATION & MENU     */}
      {/* Hamburger menu overlay for mobile devices*/}
      {/* ========================================== */}
      <AnimatePresence>
        {/* Mobile & Tablet navbar wrapper (unscrolled header or open menu drawer) */}
        <div
          style={{ top: 0 }}
          className={cn(
            "lg:hidden fixed inset-x-0 flex justify-center items-center w-full z-99999999999 pointer-events-none transition-all duration-300 ease-out",
            isCompact && !isMenu ? "opacity-0 -translate-y-6 pointer-events-none" : "opacity-100 translate-y-0"
          )}
        >
          <motion.div
            key="mobile-navbar-container"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: isMenu
                ? 'rgb(24, 24, 27)'
                : !isNBack
                ? 'rgba(15, 12, 12, 0.2)'
                : 'rgba(15, 20, 20, 0.45)',
              boxShadow: '0 4px 25px rgba(0, 0, 0, 0.1)',
              backdropFilter: isMenu ? 'blur(20px)' : 'blur(10px)',
              WebkitBackdropFilter: isMenu ? 'blur(20px)' : 'blur(10px)',
            }}
            // While the compact pill shows, this hidden full bar must not catch taps meant for the pill on phones and iPads
            className={cn("w-full px-5 md:px-8 py-[0.9rem] md:py-4 border-b border-white/5 transition-all duration-300 ease-out transform-gpu flex justify-between items-center", isCompact && !isMenu ? "pointer-events-none" : "pointer-events-auto")}
          >
            {/* Left side: CodeMate logo */}
            <div
              className="flex items-center justify-start overflow-hidden cursor-pointer shrink-0"
              onClick={() => {
                if (isMenu) setMenu(false);
                goHome();
              }}
            >
              <img
                src="/logos/brand/codemate-logo.svg"
                alt="CodeMate AI Logo"
                className="w-[136px] xs:w-[146px] sm:w-[165px] md:w-[185px] h-auto transition-all duration-300 object-contain"
              />
            </div>

            {/* Right side: Hamburger icon only (mobile and tablet) */}
            <div className="flex items-center gap-2 xs:gap-3 sm:gap-4 shrink-0 text-right">
              {/* Hamburger / Close icon (right-most) */}
              {/* 44px touch area; the negative margins keep the icon and the bar height where they are */}
              <motion.button
                type="button"
                onClick={() => { setMenu(state => !state); }}
                whileTap={{ scale: 0.92 }}
                aria-label={isMenu ? "Close menu" : "Open menu"}
                className="flex size-11 -my-2 -mr-2 justify-center items-center cursor-pointer text-white hover:text-neutral-200 transition-colors"
              >
                <Menu
                  className={cn(
                    "w-5 h-5 sm:w-6 sm:h-6 transition-all duration-200",
                    isMenu
                      ? "hidden scale-75 -rotate-45"
                      : "opacity-100 scale-100 rotate-0"
                  )}
                />
                <X
                  className={cn(
                    "w-5 h-5 sm:w-6 sm:h-6 transition-all duration-200",
                    isMenu
                      ? "opacity-100 scale-100 rotate-0"
                      : "hidden scale-75 rotate-45"
                  )}
                />
              </motion.button>
            </div>
          </motion.div>
        </div>
        {isMenu && (
          <div
            key="mobile-menu-overlay"
            className="fixed top-0 h-screen w-full left-0 z-999999999 flex"
          >
            <div className='h-full w-full'>
              <motion.div
                key={1}
                initial={{ x: -400 }}
                animate={{ x: 0 }}
                exit={{ x: -400 }}
                transition={{ duration: 0.2 }}
                className="absolute h-full w-full bg-white"
              />
              <motion.div
                key={2}
                initial={{ x: -400 }}
                animate={{ x: 0 }}
                exit={{ x: -400 }}
                transition={{ duration: 0.2, delay: 0.1 }}
                className="absolute h-full w-full bg-cyan-600 z-10"
              />
              <motion.div
                key={3}
                initial={{ x: -400 }}
                animate={{ x: 0 }}
                exit={{ x: -400 }}
                transition={{ duration: 0.2, delay: 0.2 }}
                className="absolute h-full  w-full bg-zinc-900  z-999999999999"
              >
                <div data-lenis-prevent className='relative h-full w-full overflow-y-auto overscroll-contain z-9999999999'>
                <div className='flex flex-col leading-none text-[8vw] pt-24 pl-5 gap-10 '>
                  <motion.div onClick={() => { setMenu(false); goHome(); }} whileHover={{ opacity: 0.6 }} className='flex gap-2 cursor-pointer'><span className='MenuText'>HOME</span><p className='text-[3vw] mt-1 opacity-60 text-[#00FFFF]'>01</p></motion.div>
                  {renderMobileMenu('products', '02')}
                  {renderMobileMenu('company', '03')}
                  {renderMobileLink('PARTNERSHIPS', PARTNERSHIPS_URL, '04')}
                  {renderMobileMenu('resources', '05')}
                  {renderMobileLink('CONTACT US', '/contact', '06')}
                  {renderMobileLink('DOCS', DOCS_URL, '07')}
                  {renderMobileLink('LOGIN', LOGIN_URL, '08')}
                </div>

                  <div className='mt-60 w-full bg-zinc-900'>
                    <div className='pl-5 pb-8'>
                      <div className='text-[6vw]  opacity-65 mb-3'>Socials</div>
                      <div className='flex text-[5vw] gap-4 opacity-90 group'>
                        <a href="https://www.instagram.com/codemateai" target='_blank'>
                          <div className='group-hover:opacity-20 hover:opacity-100! hover:text-[#00BFFF]'><FaInstagram size={40} className="md:w-10 md:h-10" /></div>
                        </a>
                        <a href='https://twitter.com/codemateai' target='_blank'>
                          <div className='group-hover:opacity-20 hover:opacity-100! hover:text-[#00BFFF]'><FaXTwitter size={40} className="md:w-10 md:h-10" /></div>
                        </a>
                        <a href='https://www.linkedin.com/company/codemateai/' target='_blank'>
                          <div className='group-hover:opacity-20 hover:opacity-100! hover:text-[#00BFFF]'><FaLinkedin size={40} className="md:w-10 md:h-10" /></div>
                        </a>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            </div>
            <div onClick={() => { setMenu(false); }} className='h-full w-[30%]'></div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
