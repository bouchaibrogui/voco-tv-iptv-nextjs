import Image from 'next/image';
import Link from 'next/link';
import CtaPair from '@/components/CtaPair';
import { WaveDivider } from '@/components/Sections';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-[#1e1b4b] text-white">
      <WaveDivider bg="#ffffff" fill="#1e1b4b" />
      <div className="mx-auto max-w-7xl px-4 pb-4 pt-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#ffb199]">TRY BEFORE YOU PAY</p>
        <h2 className="mx-auto mt-2 max-w-2xl font-display text-3xl font-bold tracking-wide">Try it free. Pay only when you are 100% convinced.</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-violet-200">24 hours of full access — every channel, every sport, every movie. No card details needed, no pressure, cancel anytime.</p>
        <div className="mx-auto mt-6 max-w-sm">
          <CtaPair />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-full bg-white px-4 py-2">
            <Image src="/logo-voco.svg" alt="VocoTV IPTV logo" width={190} height={43} className="h-9 w-auto" loading="lazy" />
          </span>
          <p className="mt-4 text-sm leading-relaxed text-violet-200">
            VocoTV IPTV review and setup guide — a premium IPTV subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#ffb199]">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-violet-200">
            <li><Link href="/about" className="hover:text-white">About VocoTV IPTV</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#ffb199]">Support</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-violet-200">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="hover:text-white">24h free trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/install" className="hover:text-white">Installation guide</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K Media TV</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#ffb199]">Contact us</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-violet-200">
            <li><a href={TRIAL_LINK} className="hover:text-white">WhatsApp — free trial</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-violet-300">
        © 2026 VocoTV IPTV. All rights reserved. Not affiliated with VocoTV — an independent review and setup guide. <Link href="/disclaimer" className="font-bold text-white underline underline-offset-2">Disclaimer</Link>
      </div>
    </footer>
  );
}
