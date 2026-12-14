import { useMemo, useState } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import {
  calculateHolidayPay,
  formatKRW,
  type HolidayPayInput,
} from '../../utils/calculators';
import {
  BreakdownRow,
  NoticeBanner,
  NumberField,
  ResultActions,
  SegmentedControl,
} from '../InputControls';

interface Props {
  onSave: (title: string, summary: string, detail: string) => void;
}

const DEFAULT_INPUT: HolidayPayInput = {
  hourlyWage: 10_030,
  weeklyHours: 40,
  taxType: 'none',
};

export function HolidayPayCalculator({ onSave }: Props) {
  const [input, setInput] = useState<HolidayPayInput>(DEFAULT_INPUT);
  const [savedJustNow, setSavedJustNow] = useState(false);

  const result = useMemo(() => calculateHolidayPay(input), [input]);

  const handleSave = () => {
    onSave(
      '주휴수당',
      `주휴 ${formatKRW(result.weeklyHolidayPay)} · 월 ${formatKRW(result.monthlyEstimatedNet)}`,
      `시급 ${formatKRW(input.hourlyWage)} · 주 ${input.weeklyHours}시간`
    );
    setSavedJustNow(true);
    window.setTimeout(() => setSavedJustNow(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <section
        aria-label="주휴수당 조건 입력"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            근로 시간 및 시급 입력
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            근로기준법 제55조 기준
          </span>
        </div>

        <NumberField
          id="holiday-wage"
          label="시급"
          value={input.hourlyWage}
          onChange={(hourlyWage) => setInput((prev) => ({ ...prev, hourlyWage }))}
          presets={[
            { label: '2025 최저 (10,030원)', value: 10_030 },
            { label: '2026 최저 (10,320원)', value: 10_320 },
            { label: '12,000원', value: 12_000 },
            { label: '15,000원', value: 15_000 },
          ]}
        />

        <NumberField
          id="holiday-hours"
          label="1주 소정근로시간"
          value={input.weeklyHours}
          onChange={(weeklyHours) => setInput((prev) => ({ ...prev, weeklyHours }))}
          unit="시간"
          max={168}
          allowDecimal
          hint="주 15시간 이상 개근 시 주휴수당이 발생하며, 주 40시간 초과분은 40시간 기준으로 상한 산정됩니다."
          presets={[
            { label: '14시간', value: 14 },
            { label: '15시간', value: 15 },
            { label: '20시간', value: 20 },
            { label: '30시간', value: 30 },
            { label: '40시간', value: 40 },
          ]}
        />

        <SegmentedControl
          label="세금 공제 적용"
          value={input.taxType}
          onChange={(taxType) => setInput((prev) => ({ ...prev, taxType }))}
          options={[
            { label: '세전 (미적용)', value: 'none' },
            { label: '프리랜서 3.3%', value: 'freelance_3_3' },
            { label: '4대보험 (~9.4%)', value: 'four_insurances' },
          ]}
        />

        {!result.isEligible ? (
          <NoticeBanner
            tone="warning"
            icon={<AlertTriangle className="h-4 w-4" />}
            title="주 15시간 미만은 주휴수당 미발생 대상입니다"
            description="근로기준법 제18조 제3항에 따라 4주 평균 1주 소정근로시간이 15시간 미만인 단시간 근로자는 주휴수당 의무 지급 대상에서 제외됩니다."
          />
        ) : (
          <NoticeBanner
            tone="info"
            icon={<Info className="h-4 w-4" />}
            title="주휴수당 지급 조건 충족"
            description="소정근로일을 개근하고 다음 주 근로가 예정되어 있는 경우, 주휴수당을 포함한 주급을 받을 수 있습니다."
          />
        )}
      </section>

      <section
        aria-label="주휴수당 계산 결과"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            예상 주휴수당 (1주 기준)
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono-num text-3xl sm:text-4xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
              {formatKRW(result.weeklyHolidayPay)}
            </p>
            <span className="font-mono-num text-sm font-semibold text-slate-600 dark:text-slate-300">
              주휴 {result.weeklyHolidayHours}시간분
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>주휴 포함 환산 시급 {formatKRW(result.effectiveHourlyWage)}</span>
            <span aria-hidden="true">·</span>
            <span>월 환산 4.345주 기준</span>
          </div>
        </div>

        <div className="pt-2">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            급여 산출 내역
          </h3>
          <BreakdownRow
            label="주간 기본급"
            subLabel={`${input.weeklyHours}시간 × ${formatKRW(input.hourlyWage)}`}
            value={formatKRW(result.weeklyBasePay)}
          />
          <BreakdownRow
            label="주휴수당"
            subLabel={
              result.isEligible
                ? `${result.weeklyHolidayHours}시간 × ${formatKRW(input.hourlyWage)}`
                : '주 15시간 미만'
            }
            value={formatKRW(result.weeklyHolidayPay)}
            tone={result.isEligible ? 'accent' : 'default'}
          />
          <BreakdownRow
            label="주급 합계 (세전)"
            value={formatKRW(result.weeklyTotalPay)}
            emphasize
          />
          <BreakdownRow
            label="예상 월급 (세전)"
            subLabel="주급 × 4.345주"
            value={formatKRW(result.monthlyEstimatedGross)}
          />
          {input.taxType !== 'none' && (
            <BreakdownRow
              label="예상 공제 세액"
              subLabel={input.taxType === 'freelance_3_3' ? '3.3%' : '약 9.4%'}
              value={`-${formatKRW(result.monthlyTaxAmount)}`}
              tone="negative"
            />
          )}
          <BreakdownRow
            label="예상 월 실수령액"
            value={formatKRW(result.monthlyEstimatedNet)}
            emphasize
            tone="positive"
          />
        </div>

        <ResultActions
          onSave={handleSave}
          onReset={() => {
            setInput(DEFAULT_INPUT);
            setSavedJustNow(false);
          }}
          savedJustNow={savedJustNow}
        />
      </section>
    </div>
  );
}
