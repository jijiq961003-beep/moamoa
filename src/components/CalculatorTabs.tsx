import {
  Briefcase,
  Building2,
  CalendarClock,
  Landmark,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import type { CalculatorId } from '../utils/calculators';

export interface CalculatorMeta {
  id: CalculatorId;
  label: string;
  shortLabel: string;
  description: string;
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    id: 'salary',
    label: '연봉 실수령액',
    shortLabel: '연봉·월급',
    description: '4대보험·근로소득세·비과세 반영 월 실수령액',
  },
  {
    id: 'holiday',
    label: '주휴수당',
    shortLabel: '주휴수당',
    description: '시급·주간 근로시간 기반 주휴수당 및 환산 월급',
  },
  {
    id: 'severance',
    label: '퇴직금',
    shortLabel: '퇴직금',
    description: '재직일수·평균임금·퇴직소득세 차감 실수령액',
  },
  {
    id: 'unemployment',
    label: '실업급여',
    shortLabel: '실업급여',
    description: '상·하한액 및 연령·가입기간별 구직급여 일액',
  },
  {
    id: 'loan',
    label: '대출 이자·DSR',
    shortLabel: '대출·DSR',
    description: '상환방식별 월 납입금 및 스트레스 DSR 비율',
  },
  {
    id: 'tax',
    label: '부동산 취득세',
    shortLabel: '취득세',
    description: '주택 수·조정지역·생애최초 감면 포함 세액',
  },
];

const ICONS: Record<CalculatorId, typeof Wallet> = {
  salary: Wallet,
  holiday: CalendarClock,
  severance: Briefcase,
  unemployment: ShieldCheck,
  loan: Landmark,
  tax: Building2,
};

interface CalculatorTabsProps {
  activeId: CalculatorId;
  onSelect: (id: CalculatorId) => void;
}

export function CalculatorTabs({ activeId, onSelect }: CalculatorTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="계산기 선택"
      className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900"
    >
      {CALCULATORS.map((calc) => {
        const Icon = ICONS[calc.id];
        const isActive = calc.id === activeId;
        return (
          <button
            key={calc.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            id={`tab-${calc.id}`}
            aria-controls={`panel-${calc.id}`}
            onClick={() => onSelect(calc.id)}
            className={`group flex min-h-[44px] flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-2 py-2.5 text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              isActive
                ? 'bg-blue-600 text-white shadow-sm dark:bg-blue-500'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${
                isActive
                  ? 'text-white'
                  : 'text-slate-400 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-200'
              }`}
              aria-hidden="true"
            />
            <span className="sm:hidden truncate max-w-full">{calc.shortLabel}</span>
            <span className="hidden sm:inline truncate">{calc.label}</span>
          </button>
        );
      })}
    </div>
  );
}
