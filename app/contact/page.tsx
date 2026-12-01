import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support',
  description:
    'Contact VocoTV IPTV on WhatsApp: +212 604 034 330 or info@voco-tv-iptv.com. Free installation help, trials and support in English.',
  alternates: { canonical: 'https://voco-tv-iptv.com/contact', languages: { en: 'https://voco-tv-iptv.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
