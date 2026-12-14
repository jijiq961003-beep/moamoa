import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import {
  calculateLoanDsr,
  formatKRW,
  type LoanDsrInput,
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

const DEFAULT_INPUT: LoanDsrInput = {
  principal: 300_000_000,
  annualRate: 4.0,
  termMonths: 360,
  graceMonths: 0,
  repaymentType: 'equal_principal_interest',
  annualIncome: 70_000_000,
  existingAnnualDebtPayment: 0,
  stressRateAdd: 0.75,
};

export function LoanDsrCalculator({ onSave }: Props) {
  const [input, setInput] = useState<LoanDsrInput>(DEFAULT_INPUT);
  const [showSchedule, setShowSchedule] = useState(false);
  const [savedJustNow, setSavedJustNow] = useState(false);

  const result = useMemo(() => calculateLoanDsr(input), [input]);

  const dsrText =
    result.dsrStatus === 'over_nonbank'
      ? '2금융권 규제(50%) 초과'
      : result.dsrStatus === 'over_bank'
        ? '1금융권 DSR(40%) 초과'
        : result.dsrStatus === 'caution'
          ? 'DSR 30~40% 주의 구간'
          : '1금융권 DSR(40%) 이내 안정';

  const handleSave = () => {
    onSave(
      '대출 이자·DSR',
      `월 ${formatKRW(result.firstMonthPayment)} · DSR ${result.dsrPercent}%`,
      `원금 ${formatKRW(input.principal)} · 연 ${input.annualRate}% · ${input.termMonths}개월`
    );
    setSavedJustNow(true);
    window.setTimeout(() => setSavedJustNow(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <section
          aria-label="대출 및 DSR 조건 입력"
          className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              대출 및 소득 조건 입력
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              스트레스 DSR 반영 가능
            </span>
          </div>

          <SegmentedControl
            label="상환 방식"
            value={input.repaymentType}
            onChange={(repaymentType) =>
              setInput((prev) => ({ ...prev, repaymentType }))
            }
            options={[
              { label: '원리금균등', value: 'equal_principal_interest' },
              { label: '원금균등', value: 'equal_principal' },
              { label: '체증식', value: 'graduated' },
              { label: '만기일시', value: 'bullet' },
            ]}
          />

          <NumberField
            id="loan-principal"
            label="대출 원금"
            value={input.principal}
            onChange={(principal) => setInput((prev) => ({ ...prev, principal }))}
            showKoreanHint
            presets={[
              { label: '+1,000만', value: 10_000_000, isAdd: true },
              { label: '+5,000만', value: 50_000_000, isAdd: true },
              { label: '+1억', value: 100_000_000, isAdd: true },
              { label: '3억', value: 300_000_000 },
              { label: '5억', value: 500_000_000 },
            ]}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <NumberField
              id="loan-rate"
              label="연 이자율"
              value={input.annualRate}
              onChange={(annualRate) =>
                setInput((prev) => ({ ...prev, annualRate }))
              }
              unit="%"
              max={30}
              allowDecimal
            />
            <NumberField
              id="loan-term"
              label="대출 기간"
              value={input.termMonths}
              onChange={(termMonths) =>
                setInput((prev) => ({ ...prev, termMonths }))
              }
              unit="개월"
              min={1}
              max={600}
              presets={[
                { label: '10년', value: 120 },
                { label: '20년', value: 240 },
                { label: '30년', value: 360 },
              ]}
            />
            <NumberField
              id="loan-grace"
              label="거치 기간"
              value={input.graceMonths}
              onChange={(graceMonths) =>
                setInput((prev) => ({ ...prev, graceMonths }))
              }
              unit="개월"
              min={0}
              max={120}
            />
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              DSR(총부채원리금상환비율) 계산 정보
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <NumberField
                id="loan-income"
                label="연 소득 (세전)"
                value={input.annualIncome}
                onChange={(annualIncome) =>
                  setInput((prev) => ({ ...prev, annualIncome }))
                }
                showKoreanHint
              />
              <NumberField
                id="loan-existing"
                label="기존 대출 연 원리금"
                value={input.existingAnnualDebtPayment}
                onChange={(existingAnnualDebtPayment) =>
                  setInput((prev) => ({ ...prev, existingAnnualDebtPayment }))
                }
                showKoreanHint
              />
            </div>

            <SegmentedControl
              label="스트레스 DSR 가산금리 (선택)"
              value={String(input.stressRateAdd)}
              onChange={(val) =>
                setInput((prev) => ({ ...prev, stressRateAdd: Number(val) }))
              }
              options={[
                { label: '0% (미적용)', value: '0' },
                { label: '+0.75%', value: '0.75' },
                { label: '+1.2%', value: '1.2' },
                { label: '+1.5%', value: '1.5' },
              ]}
            />
          </div>
        </section>

        <section
          aria-label="대출 이자 및 DSR 결과"
          className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {input.repaymentType === 'equal_principal'
                ? '첫 달 상환액 (원금균등)'
                : input.repaymentType === 'graduated'
                  ? '첫 달 상환액 (체증식 분할상환)'
                  : input.repaymentType === 'bullet'
                    ? '월 납입 이자 (만기일시)'
                    : '매월 상환액 (원리금균등)'}
            </p>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-mono-num text-3xl sm:text-4xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
                {formatKRW(result.firstMonthPayment)}
              </p>
              <span className="font-mono-num text-sm font-semibold text-slate-600 dark:text-slate-300">
                DSR {result.dsrPercent}%
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>총 이자 {formatKRW(result.totalInterest)}</span>
              <span aria-hidden="true">·</span>
              <span>총 상환 {formatKRW(result.totalRepayment)}</span>
            </div>
          </div>

          {input.annualIncome > 0 && (
            <NoticeBanner
              tone={
                result.dsrStatus === 'over_nonbank' || result.dsrStatus === 'over_bank'
                  ? 'danger'
                  : result.dsrStatus === 'caution'
                    ? 'warning'
                    : 'info'
              }
              icon={
                result.dsrStatus === 'over_nonbank' || result.dsrStatus === 'over_bank' ? (
                  <AlertTriangle className="h-4 w-4" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )
              }
              title={`${dsrText} (산정 DSR ${result.dsrPercent}%)`}
              description={`1금융권 DSR 40% 기준 월 최대 총 원리금 한도는 약 ${formatKRW(
                Math.round((input.annualIncome * 0.4) / 12)
              )}입니다.`}
            />
          )}

          <div>
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              상환 및 DSR 요약
            </h3>
            <BreakdownRow
              label="첫 달 / 마지막 달 납입금"
              value={`${formatKRW(result.firstMonthPayment)} / ${formatKRW(result.lastMonthPayment)}`}
            />
            <BreakdownRow
              label="월 평균 상환액"
              value={formatKRW(result.avgMonthlyPayment)}
            />
            <BreakdownRow
              label="총 대출 이자"
              value={formatKRW(result.totalInterest)}
              tone="negative"
            />
            <BreakdownRow
              label="신규 대출 연 원리금 (DSR 기준)"
              subLabel={
                input.stressRateAdd > 0
                  ? `스트레스 +${input.stressRateAdd}% 반영`
                  : undefined
              }
              value={formatKRW(result.annualNewDebtPayment)}
            />
            <BreakdownRow
              label="총 연간 원리금 상환액"
              value={formatKRW(result.totalAnnualDebtPayment)}
              emphasize
            />
          </div>

          <button
            type="button"
            onClick={() => setShowSchedule((s) => !s)}
            className="w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <span>
              {showSchedule ? '상환 스케줄 닫기' : '초기 12개월 상환 스케줄 보기'}
            </span>
            {showSchedule ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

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

      {showSchedule && result.schedulePreview.length > 0 && (
        <section
          aria-label="초기 12개월 상환 스케줄"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 overflow-x-auto"
        >
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
            초기 12개월 상환 스케줄 (원 단위)
          </h3>
          <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-2.5 font-semibold">회차</th>
                <th className="py-2.5 text-right font-semibold">월 납입금</th>
                <th className="py-2.5 text-right font-semibold">납입 원금</th>
                <th className="py-2.5 text-right font-semibold">납입 이자</th>
                <th className="py-2.5 text-right font-semibold">대출 잔액</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-mono-num">
              {result.schedulePreview.slice(0, 12).map((row) => (
                <tr
                  key={row.month}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  <td className="py-2.5 text-slate-600 dark:text-slate-300">
                    {row.month}회차
                  </td>
                  <td className="py-2.5 text-right font-semibold text-slate-900 dark:text-slate-100">
                    {formatKRW(row.payment)}
                  </td>
                  <td className="py-2.5 text-right text-slate-700 dark:text-slate-300">
                    {formatKRW(row.principalPart)}
                  </td>
                  <td className="py-2.5 text-right text-slate-500 dark:text-slate-400">
                    {formatKRW(row.interestPart)}
                  </td>
                  <td className="py-2.5 text-right text-slate-700 dark:text-slate-300">
                    {formatKRW(row.remainingBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
