import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import {
  calculateAcquisitionTax,
  formatKoreanUnits,
  formatKRW,
  type AcquisitionTaxInput,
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

const DEFAULT_INPUT: AcquisitionTaxInput = {
  price: 600_000_000,
  propertyType: 'house',
  houseCount: 1,
  isRegulatedArea: false,
  isOver85Sqm: false,
  isFirstHome: false,
};

export function AcquisitionTaxCalculator({ onSave }: Props) {
  const [input, setInput] = useState<AcquisitionTaxInput>(DEFAULT_INPUT);
  const [savedJustNow, setSavedJustNow] = useState(false);

  const result = useMemo(() => calculateAcquisitionTax(input), [input]);

  const handleSave = () => {
    const typeLabel =
      input.propertyType === 'house'
        ? `주택 ${input.houseCount >= 4 ? '4주택+' : `${input.houseCount}주택`}`
        : input.propertyType === 'officetel'
          ? '오피스텔'
          : '토지·상가';
    onSave(
      '부동산 취득세',
      `총 ${formatKRW(result.totalTax)} (${result.effectiveTotalRate}%)`,
      `매매가 ${formatKoreanUnits(input.price)} · ${typeLabel}`
    );
    setSavedJustNow(true);
    window.setTimeout(() => setSavedJustNow(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <section
        aria-label="부동산 취득세 조건 입력"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            부동산 취득 조건 입력
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            지방세법 취득세율 기준
          </span>
        </div>

        <SegmentedControl
          label="부동산 유형"
          value={input.propertyType}
          onChange={(propertyType) =>
            setInput((prev) => ({
              ...prev,
              propertyType,
              isFirstHome: propertyType === 'house' ? prev.isFirstHome : false,
            }))
          }
          options={[
            { label: '주택 (아파트·빌라)', value: 'house' },
            { label: '오피스텔', value: 'officetel' },
            { label: '토지·상가', value: 'commercial_land' },
          ]}
        />

        <NumberField
          id="tax-price"
          label="매매가 (취득가액)"
          value={input.price}
          onChange={(price) => setInput((prev) => ({ ...prev, price }))}
          showKoreanHint
          presets={[
            { label: '3억', value: 300_000_000 },
            { label: '6억', value: 600_000_000 },
            { label: '7.5억', value: 750_000_000 },
            { label: '9억', value: 900_000_000 },
            { label: '12억', value: 1_200_000_000 },
            { label: '15억', value: 1_500_000_000 },
          ]}
        />

        {input.propertyType === 'house' && (
          <>
            <SegmentedControl
              label="취득 후 보유 주택 수"
              value={String(input.houseCount)}
              onChange={(val) => {
                const count = Number(val) as 1 | 2 | 3 | 4;
                setInput((prev) => ({
                  ...prev,
                  houseCount: count,
                  isFirstHome: count === 1 ? prev.isFirstHome : false,
                }));
              }}
              options={[
                { label: '1주택', value: '1' },
                { label: '2주택', value: '2' },
                { label: '3주택', value: '3' },
                { label: '4주택+/법인', value: '4' },
              ]}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SegmentedControl
                label="대상 지역"
                value={input.isRegulatedArea ? 'regulated' : 'non_regulated'}
                onChange={(val) =>
                  setInput((prev) => ({
                    ...prev,
                    isRegulatedArea: val === 'regulated',
                  }))
                }
                options={[
                  { label: '비조정지역', value: 'non_regulated' },
                  { label: '조정대상지역', value: 'regulated' },
                ]}
              />

              <SegmentedControl
                label="전용면적"
                value={input.isOver85Sqm ? 'over85' : 'under85'}
                onChange={(val) =>
                  setInput((prev) => ({
                    ...prev,
                    isOver85Sqm: val === 'over85',
                  }))
                }
                options={[
                  { label: '85㎡ 이하', value: 'under85' },
                  { label: '85㎡ 초과', value: 'over85' },
                ]}
              />
            </div>

            {input.houseCount === 1 && (
              <label className="flex min-h-[46px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 cursor-pointer dark:border-slate-800 dark:bg-slate-800/40">
                <div>
                  <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                    생애최초 주택 구입 감면 적용
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    실거래가 12억 이하 1주택 취득 시 최대 200만원 감면
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={input.isFirstHome}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      isFirstHome: e.target.checked,
                    }))
                  }
                  className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
                />
              </label>
            )}
          </>
        )}

        <NoticeBanner
          tone="info"
          icon={<Info className="h-4 w-4" />}
          title="취득세 신고·납부 안내"
          description="부동산 취득일(잔금일)로부터 60일 이내에 관할 시·군·구청에 신고·납부해야 하며, 일시적 2주택·지방 저가주택 등은 중과 예외가 적용될 수 있습니다."
        />
      </section>

      <section
        aria-label="부동산 취득세 계산 결과"
        className="lg:col-span-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            총 납부 예상 세액
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono-num text-3xl sm:text-4xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
              {formatKRW(result.totalTax)}
            </p>
            <span className="font-mono-num text-sm font-semibold text-slate-600 dark:text-slate-300">
              실효 세율 {result.effectiveTotalRate}%
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>적용 취득세율 {result.acquisitionTaxRate}%</span>
            <span aria-hidden="true">·</span>
            <span>지방교육세 {result.localEducationTaxRate}%</span>
            <span aria-hidden="true">·</span>
            <span>농특세 {result.ruralSpecialTaxRate}%</span>
          </div>
        </div>

        <div className="pt-2">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            세목별 상세 내역
          </h3>
          <BreakdownRow
            label="산출 취득세 (감면 전)"
            subLabel={`${result.acquisitionTaxRate}%`}
            value={formatKRW(result.baseAcquisitionTax)}
          />
          {result.firstHomeDiscount > 0 && (
            <BreakdownRow
              label="생애최초 주택 구입 감면"
              subLabel="최대 200만원"
              value={`-${formatKRW(result.firstHomeDiscount)}`}
              tone="positive"
            />
          )}
          <BreakdownRow
            label="최종 취득세"
            value={formatKRW(result.acquisitionTax)}
            emphasize
          />
          <BreakdownRow
            label="지방교육세"
            subLabel={`${result.localEducationTaxRate}%`}
            value={formatKRW(result.localEducationTax)}
          />
          <BreakdownRow
            label="농어촌특별세"
            subLabel={
              result.ruralSpecialTaxRate === 0
                ? '85㎡ 이하 비과세'
                : `${result.ruralSpecialTaxRate}%`
            }
            value={formatKRW(result.ruralSpecialTax)}
          />
          <BreakdownRow
            label="총 납부세액 합계"
            value={formatKRW(result.totalTax)}
            emphasize
            tone="accent"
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
