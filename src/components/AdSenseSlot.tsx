import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSenseSlotProps {
  slotId?: string;
  positionLabel: string;
  onOpenGuide: () => void;
}

export function AdSenseSlot({
  slotId,
  positionLabel,
  onOpenGuide,
}: AdSenseSlotProps) {
  const pushedRef = useRef(false);
  const client = import.meta.env.VITE_ADSENSE_CLIENT as string | undefined;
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

  if (isConfigured) {
    return (
      <aside
        aria-label={`광고 (${positionLabel})`}
        className="my-6 overflow-hidden rounded-xl border border-slate-200/80 bg-white/60 p-2 text-center dark:border-slate-800 dark:bg-slate-900/60"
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

  return (
    <aside
      aria-label={`애드센스 슬롯 (${positionLabel})`}
      className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-100/60 px-3.5 py-2 text-xs text-slate-500 dark:border-slate-700/80 dark:bg-slate-900/50 dark:text-slate-400"
    >
      <div className="flex items-center gap-2 min-w-0 truncate">
        <span className="font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
          AdSense 광고 영역
        </span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span className="hidden sm:inline truncate">{positionLabel}</span>
      </div>
      <button
        type="button"
        onClick={onOpenGuide}
        className="min-h-[34px] rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        연동 가이드
      </button>
    </aside>
  );
}
