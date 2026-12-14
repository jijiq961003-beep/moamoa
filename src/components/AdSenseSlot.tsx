import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const DEFAULT_ADSENSE_CLIENT = 'ca-pub-5342941680909952';

interface AdSenseSlotProps {
  slotId?: string;
  positionLabel: string;
}

export function AdSenseSlot({ slotId, positionLabel }: AdSenseSlotProps) {
  const pushedRef = useRef(false);
  const client =
    (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined) ||
    DEFAULT_ADSENSE_CLIENT;
  const isConfigured = Boolean(client && slotId);

  useEffect(() => {
    if (!isConfigured || pushedRef.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Ignore AdSense initialization errors when blocked by ad blockers
    }
  }, [isConfigured]);

  if (!isConfigured) {
    return null;
  }

  return (
    <aside
      aria-label={`광고 (${positionLabel})`}
      className="my-2 overflow-hidden rounded-xl border border-slate-200/80 bg-white/60 p-2 text-center dark:border-slate-800 dark:bg-slate-900/60"
    >
      <p className="mb-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
        ADVERTISEMENT
      </p>
      <ins
        className="adsbygoogle block"
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
