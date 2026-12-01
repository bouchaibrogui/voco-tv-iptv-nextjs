import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import { DEVICES } from '@/lib/site';
import CtaPair from '@/components/CtaPair';

export const metadata: Metadata = {
  title: 'Installation Help — 13 Devices',
  description:
    'Free installation help for 13 devices: Firestick, Smart TV, Android, iPhone, Apple TV, Mac, Windows, MAG, Enigma2, Formuler, Shield and Roku. WhatsApp support.',
  alternates: { canonical: 'https://voco-tv-iptv.com/installation-help', languages: { en: 'https://voco-tv-iptv.com/installation-help' } },
};

export default function InstallationHelpPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Installation Help', '/installation-help')} />
      <h1 className="text-center text-4xl font-bold text-slate-900">Installation help</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Free remote installation on all 13 of these devices. Our team speaks English — pick your device and follow the guide, or send a message and we install it for you.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DEVICES.map((d) => (
          <article key={d.id} className="card p-6">
            <h2 className="text-lg text-slate-900">{d.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{d.note}</p>
            <p className="mt-2 text-sm"><span className="font-semibold text-brand-dark">App:</span> <span className="text-slate-600">{d.app}</span></p>
            <div className="mt-4">
              <CtaPair compact buyLabel="BUY NOW" trialLabel="FREE INSTALLATION" />
            </div>
            <p className="mt-3 text-sm">
              <Link href="/install" className="font-bold text-brand-dark">View the full guide →</Link>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
