import type { ModalTopic } from './PolicyModal';
import type { CalculatorId } from '../utils/calculators';
import { CALCULATORS } from './CalculatorTabs';

interface FooterProps {
  onSelectCalculator: (id: CalculatorId) => void;
  onOpenPolicy: (topic: ModalTopic) => void;
}

export function Footer({ onSelectCalculator, onOpenPolicy }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2 max-w-md">
            <p className="text-base font-bold text-slate-900 dark:text-slate-100">
              모아계산
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              연봉 실수령액, 주휴수당, 퇴직금, 실업급여, 대출 이자·DSR, 부동산 취득세의 계산 원리와 최신 법정 기준을 함께 제공하는 한국형 금융·세무 계산 서비스입니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
            {CALCULATORS.map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => {
                  onSelectCalculator(calc.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                {calc.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 border-t border-slate-100 dark:border-slate-800/80 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} 모아계산. 모든 계산 결과는 최신 법령 기반의 참고용 모의 산출치입니다.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenPolicy('about')}
              className="hover:text-slate-900 dark:hover:text-slate-200 underline-offset-4 hover:underline cursor-pointer"
            >
              사이트 소개 및 출처
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-slate-900 dark:hover:text-slate-200 underline-offset-4 hover:underline cursor-pointer"
            >
              개인정보처리방침
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-slate-900 dark:hover:text-slate-200 underline-offset-4 hover:underline cursor-pointer"
            >
              이용약관 및 면책조항
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
