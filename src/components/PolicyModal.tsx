import { useEffect } from 'react';
import { X } from 'lucide-react';

export type ModalTopic = 'privacy' | 'terms' | 'adsense' | null;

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
        : 'Google AdSense 연동 및 정적 배포 가이드';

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
                <strong>1. 개인정보 수집 및 서버 전송 없음:</strong> 모아계산의 모든 급여, 세금, 대출 및 부동산 계산은 사용자의 브라우저 내부에서만 처리되며, 입력한 금액·가족 수·날짜 정보는 외부 서버로 전송되거나 저장되지 않습니다.
              </p>
              <p>
                <strong>2. 로컬 저장소(localStorage) 이용:</strong> 사용자가 선택한 화면 테마(라이트/다크 모드)와 직접 저장한 &lsquo;최근 계산 기록&rsquo;은 브라우저의 로컬 저장소에만 보관되며, 브라우저 설정 또는 페이지 내 삭제 버튼을 통해 언제든 제거할 수 있습니다.
              </p>
              <p>
                <strong>3. 제3자 광고(Google AdSense) 및 쿠키:</strong> 본 사이트는 서비스 운영을 위해 Google AdSense 광고를 게재할 수 있으며, Google은 사용자의 이전 방문 기록에 기반한 맞춤형 광고 제공을 위해 쿠키를 사용할 수 있습니다. 사용자는 Google 광고 설정에서 맞춤형 광고를 언제든 해제할 수 있습니다.
              </p>
            </>
          )}

          {topic === 'terms' && (
            <>
              <p>
                <strong>1. 계산 결과의 참고용 성격:</strong> 본 홈페이지에서 제공하는 연봉 실수령액, 주휴수당, 퇴직금, 실업급여, 대출 이자/DSR, 부동산 취득세 계산 결과는 법령 및 표준 요율을 근거로 한 모의 계산 수치입니다.
              </p>
              <p>
                <strong>2. 실제 신고·지급액과의 차이:</strong> 회사의 취업규칙, 비과세 수당 구성, 연말정산 공제 항목, 금융기관별 가산금리, 지방세 특례 감면 요건 등에 따라 실제 금액과 차이가 발생할 수 있으므로 중요한 계약·신고 전에는 관할 기관(국세청, 고용센터, 위택스, 금융기관) 및 전문가 확인을 권장합니다.
              </p>
              <p>
                <strong>3. 면책 고지:</strong> 사이트 운영자는 본 계산 결과의 활용으로 인해 발생하는 직·간접적 손실에 대해 법적 책임을 지지 않습니다.
              </p>
            </>
          )}

          {topic === 'adsense' && (
            <>
              <p>
                이 프로젝트는 정적 웹 호스팅(Vercel, Cloudflare Pages, Netlify, GitHub Pages 등)에 즉시 배포할 수 있으며, Google AdSense 심사와 광고 게재에 필요한 기본 파일이 모두 포함되어 있습니다.
              </p>
              <ol className="list-decimal pl-5 space-y-2.5">
                <li>
                  <strong>게시자 ID 등록 (index.html):</strong>{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    index.html
                  </code>
                  {' '}상단에 주석 처리된{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    google-adsense-account
                  </code>{' '}
                  메타 태그와{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    adsbygoogle.js
                  </code>{' '}
                  스크립트의{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    ca-pub-XXXXXXXXXXXXXXXX
                  </code>
                  를 본인 ID로 교체하고 주석을 해제하세요.
                </li>
                <li>
                  <strong>ads.txt 및 sitemap.xml 수정:</strong>{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    public/ads.txt
                  </code>
                  의 게시자 ID와{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    public/sitemap.xml
                  </code>
                  ·
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    public/robots.txt
                  </code>
                  의 도메인을 실제 배포 URL로 수정하세요.
                </li>
                <li>
                  <strong>광고 슬롯 환경변수 설정:</strong> 배포 플랫폼 환경변수에{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    VITE_ADSENSE_CLIENT
                  </code>
                  와{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    VITE_ADSENSE_SLOT_TOP / MID / BOTTOM
                  </code>
                  을 입력하면 본문 슬롯이 실제 애드센스 광고로 자동 전환됩니다.
                </li>
                <li>
                  <strong>빌드 및 배포:</strong>{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    npm run build
                  </code>
                  를 실행해 생성되는{' '}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    dist/
                  </code>
                  폴더를 배포하세요.
                </li>
              </ol>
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
