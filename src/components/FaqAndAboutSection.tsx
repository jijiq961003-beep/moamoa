import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ModalTopic } from './PolicyModal';

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '연봉 실수령액 계산기 결과와 실제 급여명세서가 조금 다를 수 있는 이유는 무엇인가요?',
    answer:
      '실제 회사 급여명세서에서는 식대(월 20만 원 한도) 외에도 자가운전보조금, 육아수당 등 기업별 비과세 수당 구성과 건강보험 전년도 보수월액 정산분, 근로자가 직접 선택한 원천징수세액 비율(80%·100%·120%)에 따라 수천 원~수만 원 차이가 날 수 있습니다. 모아계산은 국세청 근로소득 간이세액표 100% 표준을 기준으로 산출합니다.',
  },
  {
    question: '주휴수당은 5인 미만 사업장이나 단시간 아르바이트생도 받을 수 있나요?',
    answer:
      '네, 사업장의 상시 근로자 수(5인 미만 포함)나 고용 형태와 무관하게 1주 소정근로시간이 15시간 이상이고 계약된 근로일을 개근했다면 법정 주휴수당이 지급되어야 합니다. 다만 주간 소정근로시간 자체가 15시간 미만이거나, 해당 주에 결근이 발생한 경우에는 주휴수당 지급 요건에서 제외됩니다.',
  },
  {
    question: '퇴직 전 3개월 동안 휴직이나 병가로 월급이 줄어들면 퇴직금도 줄어드나요?',
    answer:
      '근로기준법은 근로자에게 불이익이 생기지 않도록 산정된 1일 평균임금이 평소 1일 통상임금보다 낮으면 통상임금을 기준으로 퇴직금을 계산하도록 보호하고 있습니다. 또한 출산전후휴가, 육아휴직, 업무상 부상·질병 휴업 기간 등은 평균임금 산정 기간(3개월)과 임금 총액에서 제외됩니다.',
  },
  {
    question: '개인 사정으로 자발적 퇴사를 하면 무조건 실업급여를 받을 수 없나요?',
    answer:
      '원칙적으로 자발적 이직은 수급 대상이 아니지만, 고용보험법 시행규칙에서 정한 정당한 이직 사유에 해당하면 예외적으로 인정됩니다. 예를 들어 이직 전 1년 이내에 2개월 이상 임금 체불이 있었거나, 최저임금 미달 지급, 사업장 이전 등으로 왕복 출퇴근 시간이 3시간 이상 걸리게 된 경우, 질병·부상으로 업무 수행이 곤란하다는 의학적 소견이 있는 경우 등이 포함됩니다.',
  },
  {
    question: '대출 체증식 분할상환은 누구에게 유리하며, 일반 시중은행 대출도 가능한가요?',
    answer:
      '체증식 분할상환은 초기에는 원금 상환 비중을 아주 작게 두고 시간이 지날수록 상환 원금이 늘어나는 구조입니다. 현재 소득은 적지만 향후 소득 증가가 기대되는 사회초년생이나 초기 주거비 부담을 줄이려는 차주에게 유리합니다. 다만 만기까지 부담하는 총이자액은 원금균등·원리금균등보다 많으며, 주로 보금자리론·디딤돌 대출 등 정책모기지(만 40세 미만 등 요건)에서 지원됩니다.',
  },
  {
    question: '1주택자가 6억 원 초과~9억 원 이하 아파트를 매수할 때 취득세율은 어떻게 정해지나요?',
    answer:
      '매매가 6억 원 초과 9억 원 이하 구간은 세율 급등(문턱 효과)을 방지하기 위해 [취득가액(억 원) × 2/3 - 3]% 공식을 사용합니다. 예를 들어 7억 5천만 원 주택을 구입하면 7.5 × 2/3 - 3 = 2.00%의 취득세율이 산출되며, 여기에 지방교육세 0.20%(취득세율의 10%)가 더해져 전용 85㎡ 이하 기준 총 2.20%가 부과됩니다.',
  },
  {
    question: '기존 집이 팔리지 않아 일시적 2주택이 되었는데도 취득세 중과가 적용되나요?',
    answer:
      '일시적 2주택으로 신규 주택을 취득할 때는 취득 시점에 일반세율(1~3%)이 먼저 적용됩니다. 이후 법정 처분 기한(보통 신규 주택 취득일로부터 3년 이내, 지역 및 요건에 따라 상이) 내에 종전 주택을 매도하면 중과세율을 추징당하지 않지만, 기한 내 처분하지 못하면 중과세율과의 차액 및 가산세가 부과되므로 계약 전 최신 지방세법 특례 기한을 확인해야 합니다.',
  },
  {
    question: '모아계산에 입력한 급여, 대출금액, 매매가 정보가 서버에 저장되나요?',
    answer:
      '아니요. 모아계산의 모든 계산 처리는 사용자의 웹 브라우저 안에서만 동작하며, 입력하신 어떠한 금융·개인 정보도 외부 서버로 전송하거나 수집하지 않습니다. 화면 하단 저장 기록 역시 사용자 기기의 브라우저 저장소(localStorage)에만 보관되며 언제든 직접 삭제할 수 있습니다.',
  },
];

interface FaqAndAboutSectionProps {
  onOpenPolicy: (topic: ModalTopic) => void;
}

export function FaqAndAboutSection({ onOpenPolicy }: FaqAndAboutSectionProps) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set([0, 1]));

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className="space-y-12">
      {/* 자주 묻는 질문 (FAQ) */}
      <section id="faq" aria-label="자주 묻는 질문" className="space-y-5">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
            자주 묻는 질문 (FAQ)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            실제 급여 정산, 퇴직·이직 준비, 주택 자금 및 대출 계획을 세울 때 가장 많이 헷갈리는 실무 질문을 모았습니다.
          </p>
        </div>

        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.has(idx);
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question} className="px-5 sm:px-6">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left text-sm sm:text-base font-semibold text-slate-900 hover:text-blue-600 dark:text-slate-100 dark:hover:text-blue-400 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <span className="leading-snug">
                      <span className="mr-2 font-mono-num text-blue-600 dark:text-blue-400">
                        Q{idx + 1}.
                      </span>
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="pb-5 pr-4 sm:pr-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 사이트 소개 · 산출 원칙 · 데이터 출처 */}
      <section
        id="about-site"
        aria-label="모아계산 운영 원칙 및 공식 출처 안내"
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6"
      >
        <div className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            모아계산 운영 원칙 및 공식 데이터 출처
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
            모아계산은 회원가입이나 개인정보 입력 없이 한국 생활 경제에 필요한 급여·노무·금융·세무 계산을 투명한 기준으로 검증할 수 있도록 제작된 독립 정보 서비스입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-slate-100 dark:border-slate-800 pt-6">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              공식 법령 및 고시 출처
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              국세청 근로소득 간이세액표·퇴직소득세 산식, 고용노동부 최저임금·근로기준법·고용보험법, 국민연금공단·국민건강보험공단 요율 고시, 금융위원회 스트레스 DSR 기준 및 행정안전부 지방세법을 참고해 매년 정기 점검합니다.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              개인정보 비수집 원칙
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              입력하신 연봉, 부양가족 수, 대출금액, 부동산 가액 등 모든 수치는 서버에 전송되거나 저장되지 않고 기기 내 브라우저에서만 계산됩니다. 저장 기록 또한 기기 내부에만 보관됩니다.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              광고 운영 및 정책 안내
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              본 사이트는 무료 서비스 유지를 위해 Google AdSense 광고를 게재하며, 맞춤형 광고 쿠키 관리 및 서비스 이용 면책에 관한 상세 내용을 상시 공개합니다.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onOpenPolicy('about')}
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline-offset-4 hover:underline cursor-pointer"
              >
                사이트 소개 및 오류 제보
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline-offset-4 hover:underline cursor-pointer"
              >
                개인정보처리방침
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('terms')}
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline-offset-4 hover:underline cursor-pointer"
              >
                이용약관 및 면책조항
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
