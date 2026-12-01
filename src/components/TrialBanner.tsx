import Link from 'next/link';
import CtaPair from '@/components/CtaPair';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card details needed. Subscribe only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="card bg-gradient-to-r from-brand/25 to-transparent p-8 text-center">
        <p className="text-sm font-bold tracking-[0.25em] text-brand-dark">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-600">{text}</p>
        <div className="mx-auto mt-5 max-w-sm">
          <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
        </div>
        <p className="mt-3 text-sm text-slate-500">
          Still deciding? <Link href="/plans" className="font-bold text-brand-dark">See all plans &amp; prices</Link> — every card has Buy Now on top and the free trial right underneath.
        </p>
        <p className="mt-3 text-xs text-slate-500">
          ✓ No card details needed &nbsp;•&nbsp; ✓ Try free for 24 hours &nbsp;•&nbsp; ✓ Cancel anytime
        </p>
      </div>
    </section>
  );
}
