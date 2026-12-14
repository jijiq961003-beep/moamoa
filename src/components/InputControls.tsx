import type { ReactNode } from 'react';
import { Minus, Plus, RotateCcw, BookmarkPlus } from 'lucide-react';
import { formatKoreanUnits, formatNumber, parseNumericInput } from '../utils/calculators';

interface CurrencyInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (val: number) => void;
  unit?: string;
  step?: number;
  min?: number;
  max?: number;
  allowDecimal?: boolean;
  showKoreanHint?: boolean;
  hint?: string;
  presets?: { label: string; value: number; isAdd?: boolean }[];
}

export function NumberField({
  id,
  label,
  value,
  onChange,
  unit = '원',
  min = 0,
  max = 100_000_000_000,
  allowDecimal = false,
  showKoreanHint = false,
  hint,
  presets,
}: CurrencyInputProps) {
  const displayValue = allowDecimal
    ? String(value)
    : value === 0
      ? '0'
      : formatNumber(value);

  const handleChange = (raw: string) => {
    if (allowDecimal) {
      const cleaned = raw.replace(/[^\d.]/g, '');
      const num = cleaned === '' ? 0 : Number(cleaned);
      if (Number.isFinite(num)) {
        onChange(Math.min(max, Math.max(min, num)));
      }
      return;
    }
    const parsed = parseNumericInput(raw);
    onChange(Math.min(max, Math.max(min, Math.round(parsed))));
  };

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          {label}
        </label>
        {showKoreanHint && value > 0 && (
          <span className="text-xs font-medium text-blue-600 dark:text-blue-400 tabular-nums">
            {formatKoreanUnits(value)}
          </span>
        )}
      </div>
      <div className="relative flex items-center">
        <input
          id={id}
          type="text"
          inputMode={allowDecimal ? 'decimal' : 'numeric'}
          value={displayValue}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-slate-50/70 pl-4 pr-12 py-2.5 text-right font-mono-num text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-50 dark:focus:border-blue-500 dark:focus:bg-slate-900 transition-colors"
        />
        <span className="pointer-events-none absolute right-4 text-sm font-medium text-slate-500 dark:text-slate-400">
          {unit}
        </span>
      </div>
      {hint && (
        <p className="text-xs text-slate-500 dark:text-slate-400">{hint}</p>
      )}
      {presets && presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() =>
                onChange(
                  p.isAdd
                    ? Math.min(max, Math.max(min, value + p.value))
                    : p.value
                )
              }
              className="min-h-[36px] sm:min-h-[32px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50/70 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-600 dark:hover:bg-blue-950/60 dark:hover:text-blue-300 transition-colors whitespace-nowrap cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

interface SegmentedOption<T extends string> {
  label: string;
  value: T;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  value: T;
  options: SegmentedOption<T>[];
  onChange: (val: T) => void;
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div className="space-y-2">
      <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
        {label}
      </span>
      <div
        role="group"
        aria-label={label}
        className={`grid gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-800/80 ${
          options.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : ''
        }`}
        style={
          options.length === 4
            ? undefined
            : { gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }
        }
      >
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.value)}
              className={`min-h-[40px] rounded-lg px-2 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                active
                  ? 'bg-white text-blue-700 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface StepperFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (val: number) => void;
}

export function StepperField({
  label,
  value,
  min,
  max,
  unit = '명',
  onChange,
}: StepperFieldProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/40">
      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap">
        {label}
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`${label} 감소`}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="min-w-[3.25rem] text-center font-mono-num text-sm font-bold text-slate-900 dark:text-slate-100">
          {value}
          {unit}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`${label} 증가`}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

interface BreakdownRowProps {
  label: string;
  value: string;
  subLabel?: string;
  emphasize?: boolean;
  tone?: 'default' | 'positive' | 'negative' | 'accent';
}

export function BreakdownRow({
  label,
  value,
  subLabel,
  emphasize = false,
  tone = 'default',
}: BreakdownRowProps) {
  const toneClass =
    tone === 'positive'
      ? 'text-emerald-700 dark:text-emerald-400'
      : tone === 'negative'
        ? 'text-rose-700 dark:text-rose-400'
        : tone === 'accent'
          ? 'text-blue-700 dark:text-blue-400'
          : 'text-slate-900 dark:text-slate-100';

  return (
    <div
      className={`flex items-center justify-between gap-4 py-3 border-b border-slate-100 last:border-b-0 dark:border-slate-800/80 ${
        emphasize ? 'pt-3.5 font-semibold' : ''
      }`}
    >
      <div className="min-w-0">
        <span
          className={`text-sm ${
            emphasize
              ? 'font-semibold text-slate-900 dark:text-slate-100'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {label}
        </span>
        {subLabel && (
          <span className="ml-2 text-xs text-slate-400 dark:text-slate-500">
            {subLabel}
          </span>
        )}
      </div>
      <span
        className={`font-mono-num text-sm sm:text-[15px] whitespace-nowrap shrink-0 ${
          emphasize ? 'font-bold' : 'font-semibold'
        } ${toneClass}`}
      >
        {value}
      </span>
    </div>
  );
}

interface ResultHeaderActionsProps {
  onSave: () => void;
  onReset: () => void;
  savedJustNow?: boolean;
}

export function ResultActions({
  onSave,
  onReset,
  savedJustNow = false,
}: ResultHeaderActionsProps) {
  return (
    <div className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
      <button
        type="button"
        onClick={onSave}
        className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 active:scale-[0.99] dark:bg-blue-500 dark:hover:bg-blue-600 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <BookmarkPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{savedJustNow ? '기록에 저장됨' : '계산 결과 저장'}</span>
      </button>
      <button
        type="button"
        onClick={onReset}
        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>초기화</span>
      </button>
    </div>
  );
}

interface NoticeBannerProps {
  tone: 'info' | 'warning' | 'danger';
  icon: ReactNode;
  title: string;
  description: string;
}

export function NoticeBanner({ tone, icon, title, description }: NoticeBannerProps) {
  const styles =
    tone === 'danger'
      ? 'border-rose-200 bg-rose-50/80 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200'
      : tone === 'warning'
        ? 'border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200'
        : 'border-blue-200 bg-blue-50/70 text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200';

  return (
    <div className={`flex items-start gap-3 rounded-xl border p-3.5 text-xs sm:text-sm ${styles}`}>
      <div className="mt-0.5 shrink-0" aria-hidden="true">
        {icon}
      </div>
      <div className="space-y-0.5">
        <p className="font-semibold">{title}</p>
        <p className="opacity-90 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
