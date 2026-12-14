import { useEffect } from 'react';
import { X } from 'lucide-react';

export type ModalTopic = 'privacy' | 'terms' | 'about' | null;

interface PolicyModalProps {
  topic: ModalTopic;
  onClose: () => void;
}

export function PolicyModal({ topic, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const title =
    topic === 'privacy'
      ? '개인정보처리방침'
      : topic === 'terms'
        ? '이용약관 및 면책조항'
        : '모아계산 소개 및 운영 안내';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <h2
            id="policy-modal-title"
            className="text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {topic === 'privacy' && (
            <>
              <p>
                <strong>1. 개인정보 수집 및 서버 전송 없음:</strong> 모아계산의 모든 급여, 세금, 대출 및 부동산 계산은 사용자의 웹 브라우저 내부에서만 실행됩니다. 입력하신 연봉, 시급, 부양가족 수, 대출금액, 주택 매수 정보 등은 외부 서버로 전송되거나 별도 데이터베이스에 저장되지 않습니다.
              </p>
              <p>
                <strong>2. 브라우저 로컬 저장소(localStorage) 이용:</strong> 사용자가 선택한 화면 테마(라이트/다크 모드)와 직접 저장 버튼을 누른 &lsquo;최근 계산 기록&rsquo;은 사용자 기기의 브라우저 저장소에만 보관되며, 화면 내 기록 삭제 기능이나 브라우저 캐시 삭제를 통해 언제든 즉시 제거할 수 있습니다.
              </p>
              <p>
                <strong>3. 제3자 광고(Google AdSense) 및 쿠키 안내:</strong> 본 서비스는 무료 운영을 위해 Google AdSense 광고를 게재합니다. Google 및 제휴 파트너는 사용자의 본 사이트 및 다른 웹사이트 방문 기록을 바탕으로 관심 기반 광고를 제공하기 위해 쿠키(Cookie)를 사용할 수 있습니다.
              </p>
              <p>
                <strong>4. 맞춤형 광고 수신 거부:</strong> 사용자는{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Google 광고 설정(adssettings.google.com)
                </a>
                에 방문하여 맞춤형 광고를 언제든 해제하거나, 브라우저 설정에서 쿠키 저장을 거부할 수 있습니다.
              </p>
            </>
          )}

          {topic === 'terms' && (
            <>
              <p>
                <strong>1. 서비스 목적 및 참고용 성격:</strong> 본 홈페이지에서 제공하는 연봉 실수령액, 주휴수당, 퇴직금, 실업급여, 대출 이자·DSR, 부동산 취득세 계산 결과는 공개된 대한민국 법령 및 표준 고시 요율을 근거로 한 모의 계산 수치입니다.
              </p>
              <p>
                <strong>2. 실제 지급·신고액과의 차이:</strong> 소속 사업장의 취업규칙, 비과세 수당 구성, 연말정산 세액공제, 금융기관별 가산금리 및 우대조건, 지방세 특례·감면 요건 등에 따라 실제 금액과 차이가 발생할 수 있습니다.
              </p>
              <p>
                <strong>3. 최종 확인 및 면책 고지:</strong> 근로계약 체결, 대출 실행, 부동산 등기 및 세금 신고 등 중대한 의사결정 전에는 반드시 관할 기관(국세청, 고용노동부·고용센터, 국민연금·건강보험공단, 위택스, 해당 금융기관) 또는 세무·노무 전문가의 공식 안내를 확인하시기 바랍니다. 운영자는 본 계산 결과의 활용으로 발생하는 직·간접적 손실에 대해 법적 책임을 지지 않습니다.
              </p>
            </>
          )}

          {topic === 'about' && (
            <>
              <p>
                <strong>1. 모아계산 운영 목적:</strong> 모아계산은 사회초년생, 직장인, 아르바이트 근로자, 예비 매수자와 대출 이용자가 생활 속에서 자주 마주하는 6가지 핵심 급여·세무·금융 계산을 광고나 로그인 요구 없이 한눈에 검증할 수 있도록 만든 한국어 정보 서비스입니다.
              </p>
              <p>
                <strong>2. 산출 기준 및 업데이트 원칙:</strong> 모든 계산 공식은 매년 초·하반기 변경되는 최저임금, 국민연금·건강보험·고용보험 요율, 근로소득 간이세액표, 고용보험 실업급여 상·하한액, 금융위원회 스트레스 DSR 가이드라인 및 지방세법을 반영해 정기적으로 점검·갱신합니다.
              </p>
              <p>
                <strong>3. 공식 참고 출처:</strong> 국세청(근로소득 간이세액표·퇴직소득세), 고용노동부(근로기준법·최저임금 고시·고용보험법), 국민연금공단·국민건강보험공단(4대보험 요율), 행정안전부 위택스(부동산 취득세율), 금융위원회(DSR 산정 기준).
              </p>
              <p>
                <strong>4. 계산 오류 제보 및 개선 안내:</strong> 법령 개정 사항 누락이나 특정 조건에서의 계산 오차를 발견하신 경우, 이용하신 계산기 이름·입력 조건·참고 법령 기준을 정리해 사이트 배포 저장소 이슈 또는 운영자 채널을 통해 알려주시면 확인 후 신속히 반영하겠습니다.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-xl bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white transition-colors cursor-pointer"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
