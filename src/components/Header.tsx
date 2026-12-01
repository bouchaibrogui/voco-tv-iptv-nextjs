'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import CtaPair from '@/components/CtaPair';
import { TRIAL_LINK } from '@/lib/site';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/about', label: 'ABOUT' },
  { href: '/installation-help', label: 'SETUP HELP' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 shadow-lg shadow-brand/10">
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#7c3aed] via-[#ff6b5e] to-[#ffa51f] px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="flex items-center justify-between gap-3 bg-white px-4 py-3">
        <Link href="/" className="flex items-center" aria-label="VocoTV IPTV home">
          <Image src="/logo-voco.svg" alt="VocoTV IPTV logo" width={190} height={43} className="h-10 w-auto" priority />
        </Link>
        <div className="hidden w-48 sm:block">
          <CtaPair compact buyLabel="BUY NOW" trialLabel="FREE TRIAL" />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-full border-2 border-brand/40 px-4 py-2 text-sm font-bold text-brand-dark lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰ MENU
        </button>
      </div>
      <nav className="hidden bg-gradient-to-r from-[#5b21b6] via-[#7c3aed] to-[#ff6b5e] px-4 py-2 lg:block" aria-label="Main navigation">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                className={`block rounded-full px-4 py-1.5 text-sm font-bold tracking-[0.14em] text-white transition hover:bg-white/20 ${pathname === n.href ? 'bg-white/25 shadow-inner' : ''}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <nav className="bg-gradient-to-b from-[#5b21b6] to-[#7c3aed] px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <ul className="space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-full px-4 py-2 font-bold tracking-wide text-white hover:bg-white/20 ${pathname === n.href ? 'bg-white/25' : ''}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <CtaPair compact buyLabel="BUY NOW" trialLabel="FREE TRIAL" />
          </div>
        </nav>
      )}
    </header>
  );
}
