'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  X,
  Calendar,
  MapPin,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_IDENTITY, getWhatsAppUrl } from '@/lib/seo/businessIdentity';

interface NavbarProps {
  onContactClick: () => void;
  onExploreClick?: () => void;
  onServicesClick?: () => void;
  onAboutClick?: () => void;
  onFAQClick?: () => void;
  activePage?: 'home' | 'about' | 'properties' | 'services' | 'faq' | 'projects';
  overlayHero?: boolean;
}

interface NavItem {
  id: string;
  number: string;
  label: string;
  subtitle: string;
  href: string;
  action?: () => void;
}

export default function Navbar({
  onContactClick,
  onExploreClick,
  onServicesClick,
  onAboutClick,
  onFAQClick,
  activePage = 'home',
  overlayHero = false,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Auto-hide navbar on scroll down, reappear on scroll up
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Always show at top of page or if cinematic menu is open
          if (currentScrollY < 60 || menuOpen) {
            setVisible(true);
          } else if (currentScrollY > lastScrollY.current && currentScrollY - lastScrollY.current > 6) {
            // Scrolling down -> hide navbar
            setVisible(false);
          } else if (currentScrollY < lastScrollY.current && lastScrollY.current - currentScrollY > 6) {
            // Scrolling up -> show navbar
            setVisible(true);
          }

          lastScrollY.current = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  // Lock body scroll when overlay drawer is active
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Support Escape key to close the overlay drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems: NavItem[] = [
    {
      id: 'home',
      number: '01',
      label: 'Home',
      subtitle: 'Flagship architectural estates & luxury residences',
      href: '/',
    },
    {
      id: 'about',
      number: '02',
      label: 'About Us',
      subtitle: 'Corporate legacy, engineering precision & leadership',
      href: '/about',
    },
    {
      id: 'services',
      number: '03',
      label: 'Services',
      subtitle: 'Property development & sales, construction, facility care & joint ventures',
      href: '/services',
    },
    {
      id: 'projects',
      number: '04',
      label: 'Projects',
      subtitle: 'IVY Heights (Ikate, Lekki Phase 1), Ivy Homes Abijo & portfolio',
      href: '/projects',
    },
    {
      id: 'faq',
      number: '05',
      label: 'FAQ & Advisory',
      subtitle: 'Title perfection, Governor’s Consent & allocation timelines',
      href: '/#frequently-asked-questions',
      action: onFAQClick,
    },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    setMenuOpen(false);
    if (typeof window === 'undefined') return;

    if (item.id === 'home' && activePage === 'home') {
      e.preventDefault();
      if (onExploreClick) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (item.id === 'about' && activePage === 'about') {
      e.preventDefault();
      if (onAboutClick) {
        onAboutClick();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (item.id === 'services' && activePage === 'services') {
      e.preventDefault();
      if (onServicesClick) {
        onServicesClick();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (item.id === 'faq' && item.action) {
      e.preventDefault();
      item.action();
    }
  };

  const handleConsultationCTA = () => {
    setMenuOpen(false);
    onContactClick();
  };

  return (
    <>
      {/* Floating Pill Header Navigation with Hide on Scroll Down / Reappear on Scroll Up */}
      <header
        className={`${
          overlayHero ? 'fixed left-0 right-0' : 'sticky'
        } top-2 sm:top-4 z-40 w-full px-3 sm:px-6 lg:px-8 pointer-events-none transition-all duration-300 ease-out ${
          visible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        <div className="pointer-events-auto w-full max-w-7xl mx-auto rounded-full bg-[#FEFCFD]/92 backdrop-blur-md border border-stone-200/80 shadow-[0_8px_30px_rgba(22,37,33,0.06)] px-3.5 sm:px-6 py-2 sm:py-2.5 transition-all duration-300 hover:shadow-[0_12px_36px_rgba(22,37,33,0.09)] hover:border-stone-300">
          <nav
            className="flex items-center justify-between gap-3 sm:gap-4"
            aria-label="Main Navigation"
          >
            {/* LEFT ANCHOR: Chapelhill Brand Logo with Scaling Micro-Interaction */}
            <div className="flex items-center shrink-0">
              <Link
                href="/"
                className="flex items-center gap-2 group py-1 transition-transform duration-300 ease-out hover:scale-105 active:scale-95 origin-left"
                id="chapelhill-logo"
                aria-label="ChapelHill Multicompany Limited Home"
                onClick={() => setMenuOpen(false)}
              >
                <Image
                  src={BUSINESS_IDENTITY.logo.path}
                  alt={BUSINESS_IDENTITY.logo.alt}
                  width={BUSINESS_IDENTITY.logo.width}
                  height={BUSINESS_IDENTITY.logo.height}
                  className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  priority
                  referrerPolicy="no-referrer"
                />
              </Link>
            </div>

            {/* CENTER: Quick-Action Contact Details with Smooth Scaling Micro-Interactions */}
            <div className="hidden md:flex items-center gap-3 lg:gap-5 text-xs text-[#162521] font-medium">
              {/* WhatsApp Advisory Desk */}
              <a
                href={getWhatsAppUrl(
                  'Hello ChapelHill, I am inquiring about your developments and advisory services.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100/80 hover:bg-[#C0E8F9]/40 hover:text-[#461313] transition-all duration-300 ease-out hover:scale-105 active:scale-95 cursor-pointer group shadow-2xs hover:shadow-xs"
                id="nav-center-whatsapp"
                aria-label="WhatsApp Advisory Desk"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-semibold text-[#461313]">WhatsApp Desk:</span>
                <span className="text-stone-700 group-hover:text-[#461313]">
                  {BUSINESS_IDENTITY.contact.primaryPhone.display}
                </span>
              </a>

              {/* Direct Phone Line */}
              <a
                href={BUSINESS_IDENTITY.contact.primaryPhone.telHref}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full hover:bg-stone-100/90 transition-all duration-300 ease-out hover:scale-105 active:scale-95 cursor-pointer text-stone-700 hover:text-[#461313] shadow-2xs hover:shadow-xs"
                id="nav-center-phone"
                aria-label={`Call ${BUSINESS_IDENTITY.companyName}`}
              >
                <Phone className="w-3.5 h-3.5 text-[#D64933] transition-transform duration-300 group-hover:rotate-12" />
                <span>{BUSINESS_IDENTITY.contact.primaryPhone.display}</span>
              </a>
            </div>

            {/* Mobile Compact Contact (Shown only on small screens) */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href={BUSINESS_IDENTITY.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-stone-100 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-300 ease-out hover:scale-110 active:scale-95 shadow-2xs"
                aria-label="WhatsApp Direct"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
              <button
                type="button"
                onClick={onContactClick}
                className="bg-[#461313] hover:bg-[#D64933] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all duration-300 ease-out hover:scale-105 active:scale-95 shadow-2xs"
              >
                Consult
              </button>
            </div>

            {/* RIGHT: Minimalist Hamburger Menu Trigger & CTA with Scaling Micro-Interactions */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              {/* Desktop quick consultation trigger before hamburger */}
              <button
                type="button"
                onClick={onContactClick}
                id="nav-btn-book-consultation"
                className="hidden lg:inline-flex items-center gap-2 bg-[#461313] hover:bg-[#D64933] text-white text-xs font-semibold px-4 py-2 rounded-full transition-all duration-300 ease-out hover:scale-105 active:scale-95 shadow-xs hover:shadow-md cursor-pointer touch-manipulation"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Consultation</span>
              </button>

              {/* Minimalist Hamburger Button */}
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                id="navbar-hamburger-btn"
                aria-label="Open Full Navigation Menu"
                aria-expanded={menuOpen}
                className="group flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-full bg-stone-100/90 hover:bg-[#162521] text-[#162521] hover:text-white border border-stone-200/80 hover:border-[#162521] transition-all duration-300 ease-out hover:scale-105 active:scale-95 cursor-pointer touch-manipulation min-h-[40px] shadow-2xs hover:shadow-xs"
              >
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase font-heading">
                  Menu
                </span>
                {/* Minimalist 2-line bespoke hamburger icon */}
                <div className="flex flex-col justify-center items-end gap-1.2 w-4 h-3.5">
                  <span className="w-4 h-[2px] bg-current rounded-full transition-transform duration-300 group-hover:scale-x-90" />
                  <span className="w-2.5 h-[2px] bg-current rounded-full transition-transform duration-300 group-hover:w-4" />
                </div>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* FULL-SCREEN CINEMATIC OVERLAY DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="cinematic-menu-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#0c1412] text-white flex flex-col justify-between overflow-y-auto overscroll-contain select-none"
            role="dialog"
            aria-modal="true"
            aria-label="Cinematic Site Navigation"
          >
            {/* Dark Luxury Atmospheric Radial Glows & Grain Texture */}
            <div
              className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1d2d27] via-[#0f1714] to-[#080d0b]"
              aria-hidden="true"
            />
            {/* Top-Right Soft Burgundy Radial Ambient Glow */}
            <div
              className="absolute top-0 right-0 w-[550px] h-[550px] bg-[#461313]/28 rounded-full blur-[140px] pointer-events-none -z-10"
              aria-hidden="true"
            />
            {/* Bottom-Left Soft Emerald/Gold Ambient Swell */}
            <div
              className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#E5C583]/10 rounded-full blur-[120px] pointer-events-none -z-10"
              aria-hidden="true"
            />

            {/* OVERLAY TOP BAR: Logo, Immediate CTA & Minimalist Close Button */}
            <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex items-center justify-between gap-4 border-b border-white/10 shrink-0">
              {/* White Logo Container with Scaling Micro-Interaction */}
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 group py-1 transition-transform duration-300 ease-out hover:scale-105 active:scale-95 origin-left"
                aria-label="Chapelhill Home"
              >
                <Image
                  src={BUSINESS_IDENTITY.logo.path}
                  alt={BUSINESS_IDENTITY.brandName}
                  width={200}
                  height={90}
                  className="h-9 sm:h-11 w-auto object-contain brightness-0 invert opacity-95 transition-transform duration-300 group-hover:scale-[1.02]"
                  priority
                  referrerPolicy="no-referrer"
                />
              </Link>

              {/* Actions Right: Immediate CTA Button + Minimalist Close Button */}
              <div className="flex items-center gap-3 sm:gap-4">
                {/* Immediate 'Book Private Consultation' CTA Button */}
                <button
                  type="button"
                  onClick={handleConsultationCTA}
                  id="overlay-cta-book-consultation"
                  className="group bg-[#461313] hover:bg-[#D64933] text-white pl-4 sm:pl-5 pr-2.5 sm:pr-3 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm inline-flex items-center gap-2.5 transition-all duration-300 ease-out hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(70,19,19,0.5)] hover:shadow-[0_6px_28px_rgba(214,73,51,0.6)] cursor-pointer touch-manipulation min-h-[42px]"
                >
                  <span>Book Private Consultation</span>
                  <span className="w-6 h-6 rounded-full bg-white text-[#461313] group-hover:text-[#D64933] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 shrink-0">
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                </button>

                {/* Minimalist Close Trigger */}
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  id="overlay-close-btn"
                  aria-label="Close navigation overlay"
                  className="group flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#162521] border border-white/15 transition-all duration-300 ease-out hover:scale-105 active:scale-95 cursor-pointer touch-manipulation min-h-[42px]"
                >
                  <span className="text-[11px] font-bold tracking-[0.16em] uppercase font-heading">
                    Close
                  </span>
                  <X className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
                </button>
              </div>
            </div>

            {/* OVERLAY MAIN CONTENT: Staggered Large Typography Links */}
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 my-auto flex-1 flex flex-col justify-center">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.08,
                      delayChildren: 0.1,
                    },
                  },
                }}
                className="space-y-3 sm:space-y-4 max-w-5xl"
              >
                {navItems.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <motion.div
                      key={item.id}
                      variants={{
                        hidden: { opacity: 0, y: 36 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                        },
                      }}
                      className="group border-b border-white/10 pb-3 sm:pb-4 transition-colors"
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item)}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6 py-1 cursor-pointer transition-transform duration-300 ease-out group-hover:translate-x-2 active:scale-[0.99] origin-left"
                        id={`overlay-nav-${item.id}`}
                      >
                        <div className="flex items-baseline gap-3 sm:gap-6">
                          {/* Number Index */}
                          <span className="text-xs sm:text-sm font-mono text-[#E5C583] tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                            {item.number}
                          </span>
                          {/* Large Typography Link */}
                          <h2 className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading tracking-tight text-white group-hover:text-[#D64933] transition-colors leading-none">
                            {item.label}
                          </h2>
                          {isActive && (
                            <span className="hidden sm:inline-block w-2.5 h-2.5 rounded-full bg-[#D64933] ml-2" />
                          )}
                        </div>

                        {/* Right Descriptor & Arrow on Hover */}
                        <div className="flex items-center gap-3 text-stone-400 group-hover:text-white transition-colors pl-7 sm:pl-0">
                          <p className="text-xs sm:text-sm font-normal text-stone-400 group-hover:text-stone-200 transition-colors hidden md:block">
                            {item.subtitle}
                          </p>
                          <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-[#D64933] text-stone-400 group-hover:text-white flex items-center justify-center transition-all duration-200">
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {/* OVERLAY FOOTER: Quick Access Contact Columns & Security Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 border-t border-white/10 shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-stone-400"
            >
              {/* Column 1: WhatsApp Advisory */}
              <div className="space-y-1">
                <p className="text-stone-300 font-semibold uppercase tracking-wider text-[10px]">
                  Private Client WhatsApp
                </p>
                <a
                  href={BUSINESS_IDENTITY.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#E5C583] transition-colors font-medium flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>{BUSINESS_IDENTITY.contact.primaryPhone.display}</span>
                </a>
              </div>

              {/* Column 2: Direct Inquiries */}
              <div className="space-y-1">
                <p className="text-stone-300 font-semibold uppercase tracking-wider text-[10px]">
                  Direct Executive Desk
                </p>
                <a
                  href={BUSINESS_IDENTITY.contact.primaryPhone.telHref}
                  className="text-white hover:text-[#E5C583] transition-colors font-medium flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D64933]" />
                  <span>{BUSINESS_IDENTITY.contact.primaryPhone.display}</span>
                </a>
              </div>

              {/* Column 3: Corporate Email */}
              <div className="space-y-1">
                <p className="text-stone-300 font-semibold uppercase tracking-wider text-[10px]">
                  Official Email
                </p>
                <a
                  href={BUSINESS_IDENTITY.contact.emailHref}
                  className="text-white hover:text-[#E5C583] transition-colors font-medium flex items-center gap-1.5 truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#E5C583]" />
                  <span>{BUSINESS_IDENTITY.contact.email}</span>
                </a>
              </div>

              {/* Column 4: Verified Title Guarantee */}
              <div className="space-y-1">
                <p className="text-stone-300 font-semibold uppercase tracking-wider text-[10px]">
                  Title Security Guarantee
                </p>
                <p className="text-stone-400 text-[11px] leading-tight flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D64933] shrink-0" />
                  Verified Title &amp; Property Documentation
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
