export function ReferenceSection() {
  return (
    <section
      id="reference-guide"
      aria-label="계산기 산출 원리 및 법정 기준 가이드"
      className="space-y-10"
    >
      <div className="space-y-2">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
          주요 적용 기준 및 계산 원리 가이드
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          단순히 결과 숫자만 확인하는 데서 그치지 않고, 내 급여·수당·세금·대출 상환액이 어떤 법령과 산식을 거쳐 계산되는지 실제 수치 예시와 함께 이해할 수 있도록 정리했습니다.
        </p>
      </div>

      {/* 핵심 법정 요율표 2종 */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            01. 4대보험 근로자 부담 요율 기준표
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            식대(월 20만 원 한도) 등 비과세 수당을 제외한 과세 급여에 아래 요율을 곱한 뒤 10원 미만은 절사합니다.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 font-semibold">보험 항목</th>
                  <th className="py-2 text-right font-semibold">근로자 부담률</th>
                  <th className="py-2 text-right font-semibold">적용 기준</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">국민연금</td>
                  <td className="py-2 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                    4.5% (2026: 4.75%)
                  </td>
                  <td className="py-2 text-right text-slate-500 dark:text-slate-400">기준소득월액 상·하한 적용</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">건강보험</td>
                  <td className="py-2 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                    3.545%
                  </td>
                  <td className="py-2 text-right text-slate-500 dark:text-slate-400">총 7.09% 노사 절반 부담</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">장기요양보험</td>
                  <td className="py-2 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                    건보료 × 12.95%
                  </td>
                  <td className="py-2 text-right text-slate-500 dark:text-slate-400">건강보험료 연동 부과</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">고용보험</td>
                  <td className="py-2 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                    0.9%
                  </td>
                  <td className="py-2 text-right text-slate-500 dark:text-slate-400">실업급여 계정 근로자분</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            02. 주택 유상취득 취득세율 요약표
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            취득 후 세대 기준 보유 주택 수와 조정대상지역 여부에 따라 일반세율 또는 중과세율이 적용됩니다.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 font-semibold">구분 (개인 유상취득)</th>
                  <th className="py-2 text-right font-semibold">취득세율</th>
                  <th className="py-2 text-right font-semibold">지방교육세</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">1주택 · 비조정 2주택 (6억 이하)</td>
                  <td className="py-2 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                    1.0%
                  </td>
                  <td className="py-2 text-right font-mono-num text-slate-500 dark:text-slate-400">
                    0.1%
                  </td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">1주택 · 비조정 2주택 (6억~9억)</td>
                  <td className="py-2 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                    1.01% ~ 2.99%
                  </td>
                  <td className="py-2 text-right font-mono-num text-slate-500 dark:text-slate-400">
                    세율의 10%
                  </td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">1주택 · 비조정 2주택 (9억 초과)</td>
                  <td className="py-2 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                    3.0%
                  </td>
                  <td className="py-2 text-right font-mono-num text-slate-500 dark:text-slate-400">
                    0.3%
                  </td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">조정 2주택 / 비조정 3주택</td>
                  <td className="py-2 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                    8.0%
                  </td>
                  <td className="py-2 text-right font-mono-num text-slate-500 dark:text-slate-400">
                    0.4%
                  </td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">조정 3주택 / 4주택 이상</td>
                  <td className="py-2 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                    12.0%
                  </td>
                  <td className="py-2 text-right font-mono-num text-slate-500 dark:text-slate-400">
                    0.4%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </div>

      {/* 6대 분야별 상세 계산 공식 및 실전 수치 예시 */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            분야별 계산 원리 및 실제 계산 예시
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            각 계산기에서 사용하는 세부 산식과 실무에서 놓치기 쉬운 예외 사항입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
              1. 연봉 실수령액 · 비과세 · 국민연금 상한
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              연봉 계약서에 퇴직금이 별도인지 포함인지에 따라 월 세전 급여가 12등분 또는 13등분으로 나뉩니다. 여기서 비과세 식대(월 20만 원)나 자가운전보조금을 뺀 금액이 4대보험과 근로소득세의 과세 기준이 됩니다.
            </p>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-1">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                예시: 연봉 4,800만 원(퇴직금 별도, 비과세 월 20만 원, 1인 가구)
              </p>
              <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                월 세전 400만 원 → 과세 380만 원 기준 국민연금 171,000원(2026년 4.75% 적용 시 180,500원) · 건강보험 134,710원 · 장기요양 17,440원 · 고용보험 34,200원 공제 후 소득세·지방세 차감
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                ※ 2025년 국민연금 기준소득월액 상한은 617만 원, 2026년 개편 기준은 637만 원(요율 4.75%)으로 설정해 비교할 수 있습니다.
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
              2. 주휴수당 · 단시간 근로 및 월 환산 급여
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              근로기준법 제55조에 따라 1주 소정근로시간이 15시간 이상이고, 약정된 근로일을 개근하면 유급 주휴일이 부여됩니다. 주 40시간 미만 단시간 근로자는 통상 근로자(주 40시간) 비율만큼 비례해 주휴시간이 산정됩니다.
            </p>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-1">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                예시: 시급 10,030원, 주 20시간 개근 시
              </p>
              <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                주휴시간 = (20 ÷ 40) × 8 = 4시간 → 주휴수당 40,120원 / 주급 합계 240,720원 (주휴 포함 실질 시급 12,036원)
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                ※ 주 40시간을 초과해 일해도 주휴수당 상한은 주 8시간분이며, 1주 근무가 15시간 미만이면 법정 주휴수당이 발생하지 않습니다.
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
              3. 퇴직금 · 평균임금 vs 통상임금 비교 원칙
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              퇴직금은 계속근로기간 1년(365일) 이상 및 주 15시간 이상 근로 시 발생하며, 퇴직 전 3개월간 지급받은 임금 총액에 연간 상여금·미사용 연차수당의 3/12을 더해 실제 달력 일수(89~92일)로 나눈 1일 평균임금을 기준으로 삼습니다.
            </p>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-1">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                예시: 2년(730일) 근속, 3개월 급여 합계 900만 원(91일 기준)
              </p>
              <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                1일 평균임금 98,901원 × 30일 × (730 ÷ 365) = 세전 퇴직금 약 5,934,060원 (근속연수공제 후 퇴직소득세 차감)
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                ※ 병가·결근 등으로 3개월 평균임금이 평소 1일 통상임금보다 낮아진 경우, 근로자 보호를 위해 통상임금을 퇴직금 산정 기준으로 적용합니다.
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
              4. 실업급여(구직급여) · 상·하한액 및 지급일수
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              고용보험 가입 사업장에서 이직 전 18개월 내 피보험단위기간 180일 이상을 채우고 비자발적 사유로 퇴사하면 구직급여가 지급됩니다. 1일 구직급여액은 퇴직 전 평균임금의 60%지만, 법정 상·하한액 범위 내로 조정됩니다.
            </p>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-1">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                상·하한 비교 (1일 8시간 소정근로 기준)
              </p>
              <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                2025년: 하한 64,192원 ~ 상한 66,000원 / 2026년: 하한 66,048원 ~ 상한 68,100원 (만 50세·가입기간별 120~270일 지급)
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                ※ 50세 미만 1~3년 가입 시 150일, 50세 이상이거나 장애인 등록 근로자는 동일 구간에서도 180일로 수급 기간이 늘어납니다.
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
              5. 대출 상환방식(체증식 포함)과 스트레스 DSR
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              대출은 원금을 갚는 방식에 따라 월 현금흐름과 총이자가 크게 달라집니다. 원금균등은 총이자가 가장 적고, 원리금균등은 매월 납입액이 일정하며, 체증식 분할상환은 초기 원금 상환액을 줄여 사회초년생의 초기 부담을 낮추는 대신 만기 누적 이자가 더 큽니다.
            </p>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-1">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                예시: 3억 원 · 연 4.2% · 30년(360개월) 상환 비교
              </p>
              <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                원리금균등 월 약 146.7만 원 고정 / 원금균등 첫 달 약 188.3만 원→후반 감소 / 체증식 첫 달 약 105.5만 원→점진 증가
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                ※ DSR 심사 시에는 실제 약정 금리에 스트레스 가산금리를 더한 금리로 연간 원리금 상환액을 계산해 은행권 40% 이내 여부를 판단합니다.
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
              6. 부동산 취득세 · 6~9억 구간 공식 및 감면
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              1주택자 및 비조정대상지역 2주택자는 6억 원 이하 1%, 9억 원 초과 3%가 적용되며, 6억 원 초과~9억 원 이하 구간에서는 세율 급증을 막기 위한 연속 비례 산식이 적용됩니다. 전용면적 85㎡를 초과하면 농어촌특별세 0.2%가 별도 부과됩니다.
            </p>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-1">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                예시: 1주택자 7억 5천만 원(전용 84㎡) 아파트 매수 시
              </p>
              <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                취득세율 = 7.5 × (2 ÷ 3) - 3 = 2.00% + 지방교육세 0.20% = 합계 2.20% (1,650만 원, 생애최초 해당 시 최대 200만 원 감면)
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                ※ 오피스텔은 주거·업무 용도와 무관하게 취득 시점에 단일 4.6%(취득세 4% + 지방교육세 0.4% + 농특세 0.2%)가 부과됩니다.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
