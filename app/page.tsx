import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';
import CtaPair from '@/components/CtaPair';
import { HowItWorksTimeline, WaveDivider } from '@/components/Sections';

export const metadata: Metadata = {
  title: {
    absolute: 'VocoTV IPTV | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://voco-tv-iptv.com/', languages: { en: 'https://voco-tv-iptv.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'VocoTV IPTV Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://voco-tv-iptv.com/hero-voco.jpg',
  brand: { '@type': 'Brand', name: 'VocoTV IPTV' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'VocoTV IPTV',
  url: 'https://voco-tv-iptv.com/',
  logo: 'https://voco-tv-iptv.com/logo-voco.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@voco-tv-iptv.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@voco-tv-iptv.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — violet gradient with "tonight on TV" panel */}
      <section className="relative overflow-hidden">
        <Image
          src="/hero-voco.jpg"
          alt="VocoTV IPTV — 4K sports and movies at home"
          fill
          className="kenburns object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e1b4b] via-[#1e1b4b]/80 to-transparent" aria-hidden="true" />
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-gold-light sm:text-sm sm:tracking-[0.3em]">MORE THAN 185,000+ STREAMS</p>
            <h1 className="mt-4 max-w-3xl font-display text-[2.75rem] font-bold leading-[1.08] tracking-wide text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)] sm:text-6xl lg:text-7xl">
              <span className="block">Every game,</span>
              <span className="grad-text block whitespace-nowrap pb-1">every show, live</span>
              <span className="mt-1 block text-[0.58em] leading-[1.3] tracking-wide text-white/90">— VocoTV IPTV in 4K &amp; 8K</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-300">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed.
            </p>
            <div className="mt-8 max-w-md">
              <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" />
            </div>
            <p className="mt-4 text-sm">
              <Link href="/plans" className="font-bold text-white underline underline-offset-4">See plans &amp; prices →</Link>
            </p>
            <p className="mt-4 text-sm text-gray-400">✓ No card details needed &nbsp;•&nbsp; ✓ Try free for 24 hours &nbsp;•&nbsp; ✓ WhatsApp support &nbsp;•&nbsp; ✓ Cancel anytime</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-300">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
          </div>
          <aside className="card border-gold/30 p-6" aria-label="Tonight on TV">
            <p className="text-xs font-bold tracking-[0.25em] text-[#e07b00]">TONIGHT ON TV</p>
            <h2 className="mt-2 text-2xl text-slate-900">What to watch tonight</h2>
            <ul className="mt-4 space-y-3">
              {TONIGHT.map((t) => (
                <li key={t.ch + t.time} className="flex gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <span className="w-16 shrink-0 font-display text-lg font-bold text-[#e07b00]">{t.time}</span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900">{t.ch}</span>
                    <span className="block text-sm text-slate-500">{t.show}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-500">FOX, CBS, NBC, HBO and 57,000+ more channels — all in the same subscription.</p>
            <div className="mt-5">
              <CtaPair compact buyLabel="BUY NOW" trialLabel="WATCH IT FREE TONIGHT →" />
            </div>
          </aside>
        </div>
      </section>

      {/* PRICING */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#e07b00]">OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold tracking-wide text-slate-900">Pick a plan — <span className="grad-text">try it free first</span></h2>
        <p className="mt-2 text-center text-slate-500">Pick a plan — every Subscribe button opens WhatsApp for instant activation.</p>
        <div className="mt-8"><PricingSection /></div>
      </section>


      {/* CHANNEL MARQUEE */}
      <section className="overflow-hidden border-y border-slate-200 py-4" aria-label="Channels">
        <div className="marquee-track gap-8">
          {[...CHANNELS, ...CHANNELS].map((c, i) => (
            <span key={i} className="whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">{c}</span>
          ))}
        </div>
      </section>

      <WaveDivider bg="#ffffff" fill="#faf5ff" />
      {/* FEATURES */}
      <section className="bg-[#faf5ff] py-14">
        <div className="mx-auto max-w-7xl px-4">
        <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">FEATURES</p>
        <h2 className="mt-2 text-center text-3xl font-bold tracking-wide text-slate-900 sm:text-4xl">Why VocoTV IPTV</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Premium sports &amp; PPV', 'NFL Sunday Ticket games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.'],
            ['True 4K &amp; 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
            ['WhatsApp support', 'A real person answers on WhatsApp, in English — including free remote installation.'],
          ].map(([t, d]) => (
            <div key={t} className="card p-6">
              <h3 className="text-lg text-slate-900" dangerouslySetInnerHTML={{ __html: t }} />
              <p className="mt-2 text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        </div>
      </section>
      <WaveDivider bg="#faf5ff" fill="#ffffff" />

      {/* HOW IT WORKS — TIMELINE */}
      <HowItWorksTimeline />

      {/* TRUST BAND — trial + pricing facts only */}
      <WaveDivider bg="#ffffff" fill="#5b21b6" />
      <section className="bg-gradient-to-r from-[#5b21b6] via-[#7c3aed] to-[#ff6b5e] py-14">
        <div className="mx-auto max-w-7xl px-4">
        <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-[#ffd9a1]">TRY BEFORE YOU PAY</p>
        <h2 className="mx-auto mt-2 max-w-3xl text-center text-3xl font-bold tracking-wide text-white sm:text-4xl">Try it free. Pay nothing. Test free for 24 hours and get 100% convinced — only then subscribe.</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-violet-100">Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed.</p>
        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Service statistics">
          <Counter value={57000} suffix="+" label="Live channels" />
          <Counter value={185000} suffix="+" label="Movies &amp; series" />
          <Counter value={49000} suffix="+" label="Series in the library" />
          <Counter value={24} suffix="h" label="Free trial, full access" />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['No card details needed', 'Start the free trial with no payment information.'],
            ['Free 24-hour trial', 'Test every channel, every sport and every movie free for 24 hours before you pay anything.'],
            ['WhatsApp support', 'A real person answers on WhatsApp and helps with setup, including free remote installation.'],
            ['Cancel anytime', 'No lock-in. Your plan ends when you say so.'],
          ].map(([t, d]) => (
            <div key={t} className="card p-5">
              <h3 className="text-base font-bold tracking-wide text-slate-900">{t}</h3>
              <p className="mt-1 text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-sm">
          <CtaPair />
        </div>
        <p className="mt-4 text-center text-sm font-bold text-white">Premium 12 months $99.99 — about $8.33 a month. Basic 12 months $59.99 — about $4.99 a month.</p>
        </div>
      </section>
      <WaveDivider bg="#ff6b5e" fill="#faf5ff" />

      {/* LATEST GUIDES */}
      <section className="bg-[#faf5ff] py-14">
        <div className="mx-auto max-w-7xl px-4">
        <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 text-center text-3xl font-bold tracking-wide text-slate-900 sm:text-4xl">Latest premium guides</h2>
        <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-8 text-center"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
        </div>
      </section>
      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className="text-center text-3xl font-bold tracking-wide text-slate-900 sm:text-4xl">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-sm">
          <CtaPair />
        </div>
      </section>

    </>
  );
}
