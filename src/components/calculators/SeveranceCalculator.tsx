import { useMemo, useState } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import {
  calculateSeverance,
  formatKRW,
  type SeveranceInput,
} from '../../utils/calculators';
import {
  BreakdownRow,
  NoticeBanner,
  NumberField,
  ResultActions,
} from '../InputControls';

interface Props {
  onSave: (title: string, summary: string, detail: string) => void;
}

const DEFAULT_INPUT: SeveranceInput = {
  startDate: '2023-01-01',
  endDate: '2026-01-01',
  threeMonthWages: 10_500_000,
  annualBonus: 3_000_000,
  unusedLeavePay: 0,
  ordinaryDailyWage: 0,
};

function addYearsToDate(base: string, years: number): string {
  const d = new Date(`${base}T00:00:00`);
  if (Number.isNaN(d.getTime())) return base;
  d.setFullYear(d.getFullYear() + years);
  return d.toISOString().slice(0, 10);
}

export function SeveranceCalculator({ onSave }: Props) {
  const [input, setInput] = useState<SeveranceInput>(DEFAULT_INPUT);
  const [savedJustNow, setSavedJustNow] = useState(false);

  const result = useMemo(() => calculateSeverance(input), [input]);

  const handleSave = () => {
    onSave(
      '퇴직금',
      `세후 ${formatKRW(result.estimatedSeveranceNet)}`,
      `재직 ${result.totalDays.toLocaleString('ko-KR')}일 (${result.yearsDisplay}) · 세전 ${formatKRW(result.estimatedSeveranceGross)}`
    );
    setSavedJustNow(true);
    window.setTimeout(() => setSavedJustNow(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <section
        aria-label="퇴직금 조건 입력"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            근무 기간 및 급여 입력
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            근로자퇴직급여 보장법 기준
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="sev-start"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              입사일
            </label>
            <input
              id="sev-start"
              type="date"
              value={input.startDate}
              onChange={(e) =>
                setInput((prev) => ({ ...prev, startDate: e.target.value }))
              }
              className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 font-mono-num text-sm font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="sev-end"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              퇴사일 (마지막 근무 다음날)
            </label>
            <input
              id="sev-end"
              type="date"
              value={input.endDate}
              onChange={(e) =>
                setInput((prev) => ({ ...prev, endDate: e.target.value }))
              }
              className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 font-mono-num text-sm font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
            재직 기간 빠른 설정:
          </span>
          {[1, 2, 3, 5, 10].map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() =>
                setInput((prev) => ({
                  ...prev,
                  endDate: addYearsToDate(prev.startDate, yr),
                }))
              }
              className="min-h-[34px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50/70 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-600 dark:hover:text-blue-300 transition-colors cursor-pointer"
            >
              +{yr}년
            </button>
          ))}
        </div>

        <NumberField
          id="sev-3m"
          label="퇴직 전 3개월 급여 총액 (세전)"
          value={input.threeMonthWages}
          onChange={(threeMonthWages) =>
            setInput((prev) => ({ ...prev, threeMonthWages }))
          }
          showKoreanHint
          hint="기본급 + 식대·직책수당 등 정기 수당 3개월치 합계"
          presets={[
            { label: '월 250만 (750만)', value: 7_500_000 },
            { label: '월 350만 (1,050만)', value: 10_500_000 },
            { label: '월 500만 (1,500만)', value: 15_000_000 },
          ]}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="sev-bonus"
            label="연간 상여금 총액"
            value={input.annualBonus}
            onChange={(annualBonus) =>
              setInput((prev) => ({ ...prev, annualBonus }))
            }
            showKoreanHint
            hint="3/12 비율로 평균임금 합산"
          />
          <NumberField
            id="sev-leave"
            label="미사용 연차수당"
            value={input.unusedLeavePay}
            onChange={(unusedLeavePay) =>
              setInput((prev) => ({ ...prev, unusedLeavePay }))
            }
            showKoreanHint
            hint="퇴직 전전년도 미사용분 3/12 합산"
          />
        </div>

        {!result.isValidDates ? (
          <NoticeBanner
            tone="danger"
            icon={<AlertTriangle className="h-4 w-4" />}
            title="퇴사일은 입사일 이후여야 합니다"
            description="입사일과 퇴사일을 다시 확인해 주세요."
          />
        ) : !result.isEligible ? (
          <NoticeBanner
            tone="warning"
            icon={<AlertTriangle className="h-4 w-4" />}
            title="계속근로기간 1년(365일) 미만입니다"
            description="법정 퇴직금은 1주 소정근로시간 15시간 이상이면서 계속근로기간이 1년 이상일 때 발생합니다."
          />
        ) : (
          <NoticeBanner
            tone="info"
            icon={<Info className="h-4 w-4" />}
            title="법정 퇴직금 지급 요건 충족 (세금 추정치 포함)"
            description="개정 퇴직소득세(근속연수공제 상향) 기준을 적용해 예상 실수령액을 함께 산출했습니다."
          />
        )}
      </section>

      <section
        aria-label="퇴직금 계산 결과"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            예상 퇴직금 (세후 실수령)
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono-num text-3xl sm:text-4xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
              {formatKRW(result.estimatedSeveranceNet)}
            </p>
            <span className="font-mono-num text-sm font-semibold text-slate-600 dark:text-slate-300">
              세전 {formatKRW(result.estimatedSeveranceGross)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>총 재직일수 {result.totalDays.toLocaleString('ko-KR')}일</span>
            <span aria-hidden="true">·</span>
            <span>{result.yearsDisplay}</span>
          </div>
        </div>

        <div className="pt-2">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            산출 기준 및 공제 내역
          </h3>
          <BreakdownRow
            label="퇴직 전 3개월 일수"
            value={`${result.threeMonthDays}일`}
          />
          <BreakdownRow
            label="1일 평균임금"
            subLabel="상여·연차 3/12 포함"
            value={formatKRW(result.averageDailyWage)}
          />
          <BreakdownRow
            label="예상 퇴직금 (세전)"
            subLabel="1일 평균임금 × 30일 × (일수÷365)"
            value={formatKRW(result.estimatedSeveranceGross)}
            emphasize
          />
          <BreakdownRow
            label="예상 퇴직소득세 (지방세 포함)"
            subLabel="근속연수공제 반영"
            value={`-${formatKRW(result.estimatedSeveranceTax)}`}
            tone="negative"
          />
          <BreakdownRow
            label="예상 세후 실수령액"
            value={formatKRW(result.estimatedSeveranceNet)}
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
