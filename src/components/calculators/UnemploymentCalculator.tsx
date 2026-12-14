import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import {
  calculateUnemployment,
  formatKRW,
  type UnemploymentInput,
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

const DEFAULT_INPUT: UnemploymentInput = {
  ageGroup: 'under50',
  insuredPeriod: '3to5y',
  avgMonthlyWage: 3_500_000,
  dailyWorkHours: 8,
  referenceYear: '2025',
};

const PERIOD_OPTIONS: { value: UnemploymentInput['insuredPeriod']; label: string }[] = [
  { value: 'under1y', label: '1년 미만' },
  { value: '1to3y', label: '1년 ~ 3년 미만' },
  { value: '3to5y', label: '3년 ~ 5년 미만' },
  { value: '5to10y', label: '5년 ~ 10년 미만' },
  { value: 'over10y', label: '10년 이상' },
];

export function UnemploymentCalculator({ onSave }: Props) {
  const [input, setInput] = useState<UnemploymentInput>(DEFAULT_INPUT);
  const [savedJustNow, setSavedJustNow] = useState(false);

  const result = useMemo(() => calculateUnemployment(input), [input]);

  const handleSave = () => {
    onSave(
      '실업급여',
      `총 ${formatKRW(result.totalEstimatedBenefit)} (${result.benefitDays}일)`,
      `1일 ${formatKRW(result.appliedDailyBenefit)} · 월(30일) ${formatKRW(result.monthlyEstimatedBenefit)}`
    );
    setSavedJustNow(true);
    window.setTimeout(() => setSavedJustNow(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <section
        aria-label="실업급여 조건 입력"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            수급 조건 입력
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            고용보험법 구직급여 기준
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SegmentedControl
            label="퇴사 당시 만 나이"
            value={input.ageGroup}
            onChange={(ageGroup) => setInput((prev) => ({ ...prev, ageGroup }))}
            options={[
              { label: '만 50세 미만', value: 'under50' },
              { label: '만 50세 이상·장애인', value: 'over50_or_disabled' },
            ]}
          />
          <SegmentedControl
            label="적용 연도 기준"
            value={input.referenceYear}
            onChange={(referenceYear) =>
              setInput((prev) => ({ ...prev, referenceYear }))
            }
            options={[
              { label: '2025년 기준', value: '2025' },
              { label: '2026년 기준', value: '2026' },
            ]}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="unemp-period"
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            고용보험 피보험기간
          </label>
          <select
            id="unemp-period"
            value={input.insuredPeriod}
            onChange={(e) =>
              setInput((prev) => ({
                ...prev,
                insuredPeriod: e.target.value as UnemploymentInput['insuredPeriod'],
              }))
            }
            className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100"
          >
            {PERIOD_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <NumberField
          id="unemp-wage"
          label="퇴직 전 3개월 월 평균 급여 (세전)"
          value={input.avgMonthlyWage}
          onChange={(avgMonthlyWage) =>
            setInput((prev) => ({ ...prev, avgMonthlyWage }))
          }
          showKoreanHint
          presets={[
            { label: '220만원', value: 2_200_000 },
            { label: '300만원', value: 3_000_000 },
            { label: '350만원', value: 3_500_000 },
            { label: '500만원', value: 5_000_000 },
          ]}
        />

        <NumberField
          id="unemp-hours"
          label="1일 소정근로시간"
          value={input.dailyWorkHours}
          onChange={(dailyWorkHours) =>
            setInput((prev) => ({ ...prev, dailyWorkHours }))
          }
          unit="시간"
          min={1}
          max={8}
          hint="하한액 산정 시 1일 소정근로시간(최대 8시간)에 비례 적용됩니다."
          presets={[
            { label: '4시간', value: 4 },
            { label: '6시간', value: 6 },
            { label: '8시간 (전일)', value: 8 },
          ]}
        />

        <NoticeBanner
          tone="info"
          icon={<Info className="h-4 w-4" />}
          title="실업급여 수급 기본 요건"
          description="이직 전 18개월간 피보험단위기간 180일 이상, 권고사직·계약만료·정년 등 비자발적 이직 사유 및 적극적 재취업 활동이 필요합니다."
        />
      </section>

      <section
        aria-label="실업급여 계산 결과"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            총 예상 구직급여 수령액
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono-num text-3xl sm:text-4xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
              {formatKRW(result.totalEstimatedBenefit)}
            </p>
            <span className="font-mono-num text-sm font-semibold text-slate-600 dark:text-slate-300">
              총 {result.benefitDays}일 지급
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>1일 지급액 {formatKRW(result.appliedDailyBenefit)}</span>
            <span aria-hidden="true">·</span>
            <span>
              {result.limitStatus === 'upper'
                ? `상한액(${formatKRW(result.upperLimit)}) 적용`
                : result.limitStatus === 'lower'
                  ? `하한액(${formatKRW(result.lowerLimit)}) 적용`
                  : '평균임금 60% 적용'}
            </span>
          </div>
        </div>

        <div className="pt-2">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            구직급여 세부 산출
          </h3>
          <BreakdownRow
            label="1일 평균임금"
            subLabel="3개월 급여 ÷ 91일"
            value={formatKRW(result.dailyAvgWage)}
          />
          <BreakdownRow
            label="평균임금의 60%"
            value={formatKRW(result.rawDailyBenefit)}
          />
          <BreakdownRow
            label="적용 상한액 / 하한액"
            value={`${formatKRW(result.upperLimit)} / ${formatKRW(result.lowerLimit)}`}
          />
          <BreakdownRow
            label="실제 1일 구직급여 일액"
            value={formatKRW(result.appliedDailyBenefit)}
            emphasize
            tone="accent"
          />
          <BreakdownRow
            label="소정급여일수"
            value={`${result.benefitDays}일`}
          />
          <BreakdownRow
            label="월 예상 수령액 (30일 기준)"
            value={formatKRW(result.monthlyEstimatedBenefit)}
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
