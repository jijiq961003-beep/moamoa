export function ReferenceSection() {
  return (
    <section
      id="reference-guide"
      aria-label="계산기 적용 기준 및 자주 묻는 질문"
      className="space-y-8"
    >
      <div className="space-y-2">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
          주요 적용 기준 및 세율·요율 안내
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          모아계산의 6가지 금융·세무 계산기는 최신 근로기준법, 고용보험법, 국민연금·건강보험 요율 및 지방세법을 바탕으로 설계되었습니다.
        </p>
      </div>

      {/* 2x2 clean guide grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            01. 4대보험 근로자 부담 요율
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 font-semibold">항목</th>
                  <th className="py-2 text-right font-semibold">근로자 부담률</th>
                  <th className="py-2 text-right font-semibold">비고</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">국민연금</td>
                  <td className="py-2 text-right font-mono-num font-semibold">4.5% (2026: 4.75%)</td>
                  <td className="py-2 text-right text-slate-500 dark:text-slate-400">상·하한액 적용</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">건강보험</td>
                  <td className="py-2 text-right font-mono-num font-semibold">3.545%</td>
                  <td className="py-2 text-right text-slate-500 dark:text-slate-400">총 7.09%의 절반</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">장기요양보험</td>
                  <td className="py-2 text-right font-mono-num font-semibold">건보료 × 12.95%</td>
                  <td className="py-2 text-right text-slate-500 dark:text-slate-400">건보료 연동 부과</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">고용보험</td>
                  <td className="py-2 text-right font-mono-num font-semibold">0.9%</td>
                  <td className="py-2 text-right text-slate-500 dark:text-slate-400">실업급여 계정</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            02. 주택 취득세율 요약 (개인·유상취득)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 font-semibold">구분</th>
                  <th className="py-2 text-right font-semibold">취득세율</th>
                  <th className="py-2 text-right font-semibold">지방교육세</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">1주택 (6억 이하)</td>
                  <td className="py-2 text-right font-mono-num font-semibold">1.0%</td>
                  <td className="py-2 text-right font-mono-num text-slate-500 dark:text-slate-400">0.1%</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">1주택 (6억 초과~9억)</td>
                  <td className="py-2 text-right font-mono-num font-semibold">1.01% ~ 2.99%</td>
                  <td className="py-2 text-right font-mono-num text-slate-500 dark:text-slate-400">세율의 10%</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">1주택 (9억 초과)</td>
                  <td className="py-2 text-right font-mono-num font-semibold">3.0%</td>
                  <td className="py-2 text-right font-mono-num text-slate-500 dark:text-slate-400">0.3%</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-700 dark:text-slate-300">조정 2주택 / 비조정 3주택</td>
                  <td className="py-2 text-right font-mono-num font-semibold">8.0%</td>
                  <td className="py-2 text-right font-mono-num text-slate-500 dark:text-slate-400">0.4%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-2.5">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            03. 주휴수당 · 퇴직금 · 실업급여 핵심 요건
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-slate-100">주휴수당:</strong>{' '}
              1주 소정근로시간 15시간 이상 및 소정근로일 개근 시 지급. (1주 근로시간 ÷ 40) × 8 × 시급으로 계산되며 주 40시간 초과분은 8시간이 상한입니다.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">퇴직금:</strong>{' '}
              동일 사업장에서 주 15시간 이상, 1년(365일) 이상 계속 근로 후 퇴직할 때 발생합니다. 퇴직 전 3개월 평균임금이 통상임금보다 낮으면 통상임금을 적용합니다.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">실업급여:</strong>{' '}
              비자발적 퇴사 및 피보험단위기간 180일 이상 요건 충족 시 연령과 가입기간에 따라 최소 120일에서 최대 270일까지 지급됩니다.
            </li>
          </ul>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-2.5">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            04. 대출 상환방식과 DSR(총부채원리금상환비율)
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-slate-100">원리금균등상환:</strong>{' '}
              매달 내는 원금과 이자의 합계가 만기까지 동일해 가계 지출 계획 수립에 유리합니다.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">원금균등상환:</strong>{' '}
              매달 동일한 원금을 상환하고 남은 잔액에 대해 이자가 붙어, 총 이자 부담이 가장 적습니다.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">체증식 분할상환:</strong>{' '}
              초기 원금 상환 부담을 줄이고 회차가 지날수록 원금 상환액이 늘어나는 방식으로, 사회초년생이나 초기 현금흐름 확보가 필요할 때 활용합니다.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">DSR 40% 규제:</strong>{' '}
              연 소득 대비 모든 대출의 연간 원리금 상환액 비율로, 은행권 40%·비은행권 50% 규제가 적용되며 스트레스 금리 가산 시 한도가 줄어들 수 있습니다.
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
