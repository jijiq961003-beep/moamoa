import { useMemo, useState } from 'react';
import {
  calculateSalary,
  formatKoreanUnits,
  formatKRW,
  type SalaryInput,
} from '../../utils/calculators';
import {
  BreakdownRow,
  NumberField,
  ResultActions,
  SegmentedControl,
  StepperField,
} from '../InputControls';

interface Props {
  onSave: (title: string, summary: string, detail: string) => void;
}

const DEFAULT_INPUT: SalaryInput = {
  mode: 'annual',
  amount: 50_000_000,
  nonTaxableMonthly: 200_000,
  dependents: 1,
  childrenUnder20: 0,
  severanceIncluded: false,
  pensionYear: '2025',
};

export function SalaryCalculator({ onSave }: Props) {
  const [input, setInput] = useState<SalaryInput>(DEFAULT_INPUT);
  const [savedJustNow, setSavedJustNow] = useState(false);

  const result = useMemo(() => calculateSalary(input), [input]);

  const netRatio =
    result.monthlyGross > 0
      ? Math.round((result.monthlyNet / result.monthlyGross) * 100)
      : 0;

  const handleSave = () => {
    const baseLabel =
      input.mode === 'annual'
        ? `연봉 ${formatKoreanUnits(input.amount)}`
        : `월급 ${formatKoreanUnits(input.amount)}`;
    onSave(
      '연봉 실수령액',
      `월 ${formatKRW(result.monthlyNet)}`,
      `${baseLabel} · 공제율 ${result.effectiveDeductionRate}% · 부양 ${input.dependents}명`
    );
    setSavedJustNow(true);
    window.setTimeout(() => setSavedJustNow(false), 1800);
  };

  const handleReset = () => {
    setInput(DEFAULT_INPUT);
    setSavedJustNow(false);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left: Inputs */}
      <section
        aria-label="급여 조건 입력"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            급여 조건 입력
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            4대보험 · 간이세액표 반영
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SegmentedControl
            label="급여 기준"
            value={input.mode}
            onChange={(mode) =>
              setInput((prev) => ({
                ...prev,
                mode,
                amount:
                  mode === 'monthly' && prev.mode === 'annual'
                    ? Math.round(prev.amount / 12)
                    : mode === 'annual' && prev.mode === 'monthly'
                      ? prev.amount * 12
                      : prev.amount,
              }))
            }
            options={[
              { label: '연봉 기준', value: 'annual' },
              { label: '월급 기준', value: 'monthly' },
            ]}
          />

          <SegmentedControl
            label="퇴직금 포함 여부"
            value={input.severanceIncluded ? 'included' : 'separate'}
            onChange={(val) =>
              setInput((prev) => ({
                ...prev,
                severanceIncluded: val === 'included',
              }))
            }
            options={[
              { label: '별도 (÷12)', value: 'separate' },
              { label: '포함 (÷13)', value: 'included' },
            ]}
          />
        </div>

        <NumberField
          id="salary-amount"
          label={input.mode === 'annual' ? '세전 연봉' : '세전 월급'}
          value={input.amount}
          onChange={(amount) => setInput((prev) => ({ ...prev, amount }))}
          showKoreanHint
          presets={
            input.mode === 'annual'
              ? [
                  { label: '3,500만', value: 35_000_000 },
                  { label: '4,500만', value: 45_000_000 },
                  { label: '5,000만', value: 50_000_000 },
                  { label: '6,500만', value: 65_000_000 },
                  { label: '8,000만', value: 80_000_000 },
                  { label: '1억', value: 100_000_000 },
                ]
              : [
                  { label: '250만', value: 2_500_000 },
                  { label: '350만', value: 3_500_000 },
                  { label: '450만', value: 4_500_000 },
                  { label: '600만', value: 6_000_000 },
                ]
          }
        />

        <NumberField
          id="salary-nontax"
          label="비과세액 (월)"
          value={input.nonTaxableMonthly}
          onChange={(nonTaxableMonthly) =>
            setInput((prev) => ({ ...prev, nonTaxableMonthly }))
          }
          hint="식대 비과세 월 최대 200,000원, 자가운전보조금 등 포함 가능"
          presets={[
            { label: '0원', value: 0 },
            { label: '20만원 (식대)', value: 200_000 },
            { label: '40만원 (식대+차량)', value: 400_000 },
          ]}
        />

        <div className="space-y-3">
          <StepperField
            label="부양가족 수 (본인 포함)"
            value={input.dependents}
            min={1}
            max={11}
            onChange={(dependents) =>
              setInput((prev) => ({
                ...prev,
                dependents,
                childrenUnder20: Math.min(prev.childrenUnder20, Math.max(0, dependents - 1)),
              }))
            }
          />
          <StepperField
            label="20세 이하 자녀 수"
            value={input.childrenUnder20}
            min={0}
            max={Math.max(0, input.dependents - 1)}
            onChange={(childrenUnder20) =>
              setInput((prev) => ({ ...prev, childrenUnder20 }))
            }
          />
        </div>

        <SegmentedControl
          label="국민연금 요율 기준"
          value={input.pensionYear}
          onChange={(pensionYear) => setInput((prev) => ({ ...prev, pensionYear }))}
          options={[
            { label: '2025년 기준 (4.5%)', value: '2025' },
            { label: '2026년 개편 (4.75%)', value: '2026' },
          ]}
        />
      </section>

      {/* Right: Results */}
      <section
        aria-label="월 예상 실수령액 결과"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            월 예상 실수령액
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono-num text-3xl sm:text-4xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
              {formatKRW(result.monthlyNet)}
            </p>
            <span className="font-mono-num text-sm font-semibold text-slate-600 dark:text-slate-300">
              연 {formatKRW(result.annualNet)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>세전 월급 {formatKRW(result.monthlyGross)}</span>
            <span aria-hidden="true">·</span>
            <span>실수령 비율 {netRatio}%</span>
            <span aria-hidden="true">·</span>
            <span>공제율 {result.effectiveDeductionRate}%</span>
          </div>

          {/* Clean proportional bar */}
          <div
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800 flex"
            aria-hidden="true"
          >
            <div
              className="bg-blue-600 dark:bg-blue-500 transition-all duration-200"
              style={{ width: `${netRatio}%` }}
            />
            <div
              className="bg-slate-300 dark:bg-slate-600 transition-all duration-200"
              style={{ width: `${Math.max(0, 100 - netRatio)}%` }}
            />
          </div>
        </div>

        <div className="pt-2">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            월 공제액 상세 내역
          </h3>
          <BreakdownRow
            label="국민연금"
            subLabel={input.pensionYear === '2026' ? '4.75%' : '4.5%'}
            value={`-${formatKRW(result.nationalPension)}`}
          />
          <BreakdownRow
            label="건강보험"
            subLabel="3.545%"
            value={`-${formatKRW(result.healthInsurance)}`}
          />
          <BreakdownRow
            label="장기요양보험"
            subLabel="건보료의 12.95%"
            value={`-${formatKRW(result.longTermCare)}`}
          />
          <BreakdownRow
            label="고용보험"
            subLabel="0.9%"
            value={`-${formatKRW(result.employmentInsurance)}`}
          />
          <BreakdownRow
            label="근로소득세"
            subLabel="간이세액 기준"
            value={`-${formatKRW(result.incomeTax)}`}
          />
          <BreakdownRow
            label="지방소득세"
            subLabel="소득세의 10%"
            value={`-${formatKRW(result.localIncomeTax)}`}
          />
          <BreakdownRow
            label="월 공제액 합계"
            value={`-${formatKRW(result.totalDeductions)}`}
            emphasize
            tone="negative"
          />
        </div>

        <ResultActions
          onSave={handleSave}
          onReset={handleReset}
          savedJustNow={savedJustNow}
        />
      </section>
    </div>
  );
}
