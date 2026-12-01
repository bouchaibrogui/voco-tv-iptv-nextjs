import Link from 'next/link';
import CtaPair from '@/components/CtaPair';

/** Wave divider between sections: container bg = previous section, path fill = next section. */
export function WaveDivider({ bg = '#ffffff', fill = '#faf5ff' }: { bg?: string; fill?: string }) {
  return (
    <div aria-hidden="true" className="leading-none" style={{ background: bg }}>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-[42px] w-full sm:h-[56px]">
        <path d="M0,50 C240,90 480,10 720,45 C960,80 1200,20 1440,55 L1440,90 L0,90 Z" fill={fill} />
      </svg>
    </div>
  );
}

/** Vertical timeline — the "how it works" section of the Wave / Timeline layout. */
export function HowItWorksTimeline() {
  const steps = [
    { n: '1', t: 'Start your free trial', d: 'Message us on WhatsApp — activation takes a few minutes, no card details needed. You get full Premium access for 24 hours.' },
    { n: '2', t: 'Install your player app', d: 'Firestick: IBO Pro Player via Downloader (ask on WhatsApp for the current code). Smart TV, Android, iOS and more — see the install page.' },
    { n: '3', t: 'Watch everything', d: 'Log in with the details we send you and enjoy 57,000+ channels and 185,000+ movies and series — live sport, films, news, all of it.' },
    { n: '4', t: 'Pay only when convinced', d: 'Liked what you saw? Pick a plan on WhatsApp — Basic from $14.99 or Premium from $19.99. Did not? Walk away. Nothing was charged.' },
  ];
  return (
    <section aria-label="How it works" className="mx-auto max-w-3xl px-4 py-14">
      <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">HOW IT WORKS</p>
      <h2 className="mt-2 text-center font-display text-3xl font-bold tracking-wide text-slate-900 sm:text-4xl">
        From trial to TV in four steps
      </h2>
      <ol className="relative mt-10 space-y-10 border-l-2 border-dashed border-brand/50 pl-0">
        {steps.map((s) => (
          <li key={s.n} className="relative pl-14">
            <span className="absolute -left-[25px] top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand to-coral font-display text-xl font-bold text-white shadow-lg shadow-brand/30">
              {s.n}
            </span>
            <h3 className="text-xl font-bold text-slate-900">{s.t}</h3>
            <p className="mt-1 max-w-xl leading-relaxed text-slate-600">{s.d}</p>
          </li>
        ))}
      </ol>
      <div className="mx-auto mt-10 max-w-sm">
        <CtaPair />
      </div>
    </section>
  );
}

export function FreeTrialCta({ title = 'Start your free 24-hour trial' }: { title?: string }) {
  return (
    <div className="card my-8 bg-gradient-to-r from-brand/20 to-transparent p-6 text-center">
      <h2 className="text-2xl tracking-wide text-slate-900">{title}</h2>
      <p className="mt-2 text-slate-600">No card details needed. Test every channel, every sport and every movie on your own TV first.</p>
      <div className="mx-auto mt-5 max-w-sm">
        <CtaPair />
      </div>
      <p className="mt-3 text-sm text-slate-500">
        Or see <Link href="/plans" className="font-bold text-brand-dark">all plans &amp; prices</Link> first.
      </p>
    </div>
  );
}

export function PricingTableMini() {
  return (
    <div className="my-8 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[#f5f3ff] text-left text-brand-dark">
            <th className="border border-slate-200 p-3">Plan</th>
            <th className="border border-slate-200 p-3">Channels</th>
            <th className="border border-slate-200 p-3">VOD</th>
            <th className="border border-slate-200 p-3">Quality</th>
            <th className="border border-slate-200 p-3">Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Basic — 12 months</td>
            <td className="border border-slate-200 p-3">10,000+</td>
            <td className="border border-slate-200 p-3">80,000</td>
            <td className="border border-slate-200 p-3">HD / FHD</td>
            <td className="border border-slate-200 p-3">$59.99</td>
          </tr>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Premium — 12 months</td>
            <td className="border border-slate-200 p-3">57,000+</td>
            <td className="border border-slate-200 p-3">185,000</td>
            <td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td>
            <td className="border border-slate-200 p-3">$99.99</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-sm text-slate-500">
        Basic from $14.99/month, Premium from $19.99/month. Premium multi-device: 2 devices $159.99, 3 devices $224.99, 4 devices $269.99 per year.
      </p>
    </div>
  );
}

export function StartGuide() {
  const steps = [
    { n: '1', t: 'Start your free trial', d: 'Message us on WhatsApp — activation takes a few minutes, no card details needed.' },
    { n: '2', t: 'Install your player app', d: 'Firestick: IBO Pro Player via Downloader (ask on WhatsApp for the current code). Smart TV, Android, iOS and more — see the install page.' },
    { n: '3', t: 'Watch everything', d: 'Log in with the details we send you and enjoy 57,000+ channels and 185,000+ movies and series.' },
  ];
  return (
    <section aria-label="How to start" className="my-8">
      <h2 className="text-2xl tracking-wide text-slate-900">Get started in 3 steps</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {steps.map((s) => (
          <div key={s.n} className="card p-4">
            <p className="font-display text-3xl font-bold grad-text">{s.n}</p>
            <h3 className="mt-1 text-base text-slate-900">{s.t}</h3>
            <p className="mt-1 text-sm text-slate-500">{s.d}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-6 max-w-sm">
        <CtaPair />
      </div>
    </section>
  );
}
