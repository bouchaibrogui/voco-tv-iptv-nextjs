import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * Stacked CTA pair — the standing site rule (29 Nov 2026):
 * BUY on top, FREE TRIAL directly underneath, same width.
 * Never show only one of them in a CTA group.
 */
export default function CtaPair({
  compact = false,
  className = '',
  buyLabel = 'BUY NOW',
  trialLabel = 'START FREE 24-HOUR TRIAL',
}: {
  compact?: boolean;
  className?: string;
  buyLabel?: string;
  trialLabel?: string;
}) {
  const pad = compact ? 'px-4 py-2 text-sm' : 'px-6 py-3 text-sm sm:text-base';
  return (
    <div className={`flex flex-col gap-3 ${className}`} role="group" aria-label="Buy or try free">
      <a href={BUY_LINK} className={`grad-btn block w-full rounded-full ${pad} text-center font-bold`}>
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`block w-full rounded-full border-2 border-brand/60 bg-white ${pad} text-center font-bold text-brand-dark`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
