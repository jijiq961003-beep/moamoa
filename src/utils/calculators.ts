export type CalculatorId =
  | 'salary'
  | 'holiday'
  | 'severance'
  | 'unemployment'
  | 'loan'
  | 'tax';

export interface SalaryInput {
  mode: 'annual' | 'monthly';
  amount: number; // 원
  nonTaxableMonthly: number; // 비과세액(월), 원
  dependents: number; // 본인 포함 부양가족 수 (1~11)
  childrenUnder20: number; // 20세 이하 자녀 수
  severanceIncluded: boolean; // 퇴직금 포함 여부 (true: /13, false: /12)
  pensionYear: '2025' | '2026'; // 2025(4.5%) vs 2026 개편(4.75%)
}

export interface SalaryResult {
  monthlyGross: number;
  monthlyTaxable: number;
  nationalPension: number;
  healthInsurance: number;
  longTermCare: number;
  employmentInsurance: number;
  incomeTax: number;
  localIncomeTax: number;
  totalDeductions: number;
  monthlyNet: number;
  annualNet: number;
  effectiveDeductionRate: number;
}

export interface HolidayPayInput {
  hourlyWage: number; // 시급 (원)
  weeklyHours: number; // 1주 소정근로시간 (시간)
  taxType: 'none' | 'freelance_3_3' | 'four_insurances';
}

export interface HolidayPayResult {
  isEligible: boolean;
  weeklyBasePay: number;
  weeklyHolidayHours: number;
  weeklyHolidayPay: number;
  weeklyTotalPay: number;
  effectiveHourlyWage: number;
  monthlyEstimatedGross: number;
  monthlyTaxAmount: number;
  monthlyEstimatedNet: number;
}

export interface SeveranceInput {
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  threeMonthWages: number; // 퇴직 전 3개월 급여 총액 (세전)
  annualBonus: number; // 연간 상여금 총액
  unusedLeavePay: number; // 미사용 연차수당
  ordinaryDailyWage?: number; // 1일 통상임금 (선택)
}

export interface SeveranceResult {
  isValidDates: boolean;
  isEligible: boolean; // 365일 이상 여부
  totalDays: number;
  yearsDisplay: string;
  threeMonthDays: number;
  averageDailyWage: number;
  appliedDailyWage: number;
  usedOrdinaryWage: boolean;
  estimatedSeveranceGross: number;
  estimatedSeveranceTax: number;
  estimatedSeveranceNet: number;
}

export interface UnemploymentInput {
  ageGroup: 'under50' | 'over50_or_disabled';
  insuredPeriod: 'under1y' | '1to3y' | '3to5y' | '5to10y' | 'over10y';
  avgMonthlyWage: number; // 퇴직 전 3개월 월 평균 세전 급여
  dailyWorkHours: number; // 1일 소정근로시간 (기본 8)
  referenceYear: '2025' | '2026';
}

export interface UnemploymentResult {
  dailyAvgWage: number;
  rawDailyBenefit: number;
  upperLimit: number;
  lowerLimit: number;
  appliedDailyBenefit: number;
  limitStatus: 'upper' | 'lower' | 'normal';
  benefitDays: number;
  monthlyEstimatedBenefit: number; // 30일 기준
  totalEstimatedBenefit: number;
}

export interface LoanDsrInput {
  principal: number; // 대출 원금 (원)
  annualRate: number; // 연 이자율 (%)
  termMonths: number; // 대출 기간 (개월)
  graceMonths: number; // 거치 기간 (개월)
  repaymentType: 'equal_principal_interest' | 'equal_principal' | 'graduated' | 'bullet';
  annualIncome: number; // 연 소득 (원)
  existingAnnualDebtPayment: number; // 기존 대출 연간 원리금 상환액 (원)
  stressRateAdd: number; // 스트레스 DSR 가산금리 (%)
}

export interface LoanScheduleRow {
  month: number;
  payment: number;
  principalPart: number;
  interestPart: number;
  remainingBalance: number;
}

export interface LoanDsrResult {
  firstMonthPayment: number;
  lastMonthPayment: number;
  avgMonthlyPayment: number;
  totalInterest: number;
  totalRepayment: number;
  annualNewDebtPayment: number;
  totalAnnualDebtPayment: number;
  dsrPercent: number;
  dsrStatus: 'safe' | 'caution' | 'over_bank' | 'over_nonbank';
  maxMonthlyPaymentAt40Dsr: number;
  schedulePreview: LoanScheduleRow[];
}

export interface AcquisitionTaxInput {
  price: number; // 매매가 (원)
  propertyType: 'house' | 'officetel' | 'commercial_land';
  houseCount: 1 | 2 | 3 | 4; // 취득 후 기준 주택 수 (4는 4주택 이상/법인)
  isRegulatedArea: boolean; // 조정대상지역 여부
  isOver85Sqm: boolean; // 전용면적 85㎡ 초과 여부
  isFirstHome: boolean; // 생애최초 주택 구입 감면 (실거래가 12억 이하, 1주택)
}

export interface AcquisitionTaxResult {
  acquisitionTaxRate: number; // %
  localEducationTaxRate: number; // %
  ruralSpecialTaxRate: number; // %
  baseAcquisitionTax: number;
  firstHomeDiscount: number;
  acquisitionTax: number;
  localEducationTax: number;
  ruralSpecialTax: number;
  totalTax: number;
  effectiveTotalRate: number; // %
}

// 10원 미만 절사
export function floorTo10(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.floor(value / 10) * 10;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function formatKRW(value: number): string {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  return `${safe.toLocaleString('ko-KR')}원`;
}

export function formatNumber(value: number): string {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  return safe.toLocaleString('ko-KR');
}

export function parseNumericInput(raw: string): number {
  const cleaned = raw.replace(/[^\d.]/g, '');
  if (!cleaned) return 0;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatKoreanUnits(won: number): string {
  if (!Number.isFinite(won) || won <= 0) return '0원';
  const rounded = Math.round(won);
  const eok = Math.floor(rounded / 100_000_000);
  const man = Math.floor((rounded % 100_000_000) / 10_000);
  const rest = rounded % 10_000;
  const parts: string[] = [];
  if (eok > 0) parts.push(`${eok.toLocaleString('ko-KR')}억`);
  if (man > 0) parts.push(`${man.toLocaleString('ko-KR')}만`);
  if (rest > 0 && eok === 0) parts.push(`${rest.toLocaleString('ko-KR')}`);
  return `${parts.join(' ')}원`;
}

/**
 * 1. 연봉 실수령액 계산기
 */
export function calculateSalary(input: SalaryInput): SalaryResult {
  const amount = Math.max(0, input.amount || 0);
  const divisor = input.mode === 'annual' ? (input.severanceIncluded ? 13 : 12) : 1;
  const monthlyGross = Math.floor(amount / divisor);
  const nonTaxable = clamp(input.nonTaxableMonthly || 0, 0, monthlyGross);
  const monthlyTaxable = Math.max(0, monthlyGross - nonTaxable);

  // 국민연금: 하한 390,000원 ~ 상한 6,170,000원(2025) / 6,370,000원(2026)
  const pensionRate = input.pensionYear === '2026' ? 0.0475 : 0.045;
  const pensionUpper = input.pensionYear === '2026' ? 6_370_000 : 6_170_000;
  const pensionBase =
    monthlyTaxable <= 0 ? 0 : clamp(monthlyTaxable, 390_000, pensionUpper);
  const nationalPension = floorTo10(pensionBase * pensionRate);

  // 건강보험: 3.545% (하한 279,266원, 상한 약 119,625,100원)
  const healthBase = monthlyTaxable <= 0 ? 0 : Math.max(monthlyTaxable, 279_266);
  const healthInsurance = floorTo10(healthBase * 0.03545);

  // 장기요양보험: 건강보험료의 12.95%
  const longTermCare = floorTo10(healthInsurance * 0.1295);

  // 고용보험: 0.9%
  const employmentInsurance = floorTo10(monthlyTaxable * 0.009);

  // 근로소득 간이세액 계산
  const annualTaxable = monthlyTaxable * 12;
  let earnedIncomeDeduction = 0;
  if (annualTaxable <= 5_000_000) {
    earnedIncomeDeduction = annualTaxable * 0.7;
  } else if (annualTaxable <= 15_000_000) {
    earnedIncomeDeduction = 3_500_000 + (annualTaxable - 5_000_000) * 0.4;
  } else if (annualTaxable <= 45_000_000) {
    earnedIncomeDeduction = 7_500_000 + (annualTaxable - 15_000_000) * 0.15;
  } else if (annualTaxable <= 100_000_000) {
    earnedIncomeDeduction = 12_000_000 + (annualTaxable - 45_000_000) * 0.05;
  } else {
    earnedIncomeDeduction = Math.min(
      20_000_000,
      14_750_000 + (annualTaxable - 100_000_000) * 0.02
    );
  }

  const dependents = clamp(Math.round(input.dependents || 1), 1, 11);
  const personalDeduction = dependents * 1_500_000;
  const pensionDeduction = nationalPension * 12;

  // 간이세액표 특별소득공제 근사 산식 (소득세법 시행령 별표2)
  let specialDeduction = 0;
  if (annualTaxable > 0) {
    if (dependents === 1) {
      if (annualTaxable <= 30_000_000) {
        specialDeduction = 3_100_000 + annualTaxable * 0.04;
      } else if (annualTaxable <= 45_000_000) {
        specialDeduction =
          3_100_000 +
          annualTaxable * 0.04 -
          (annualTaxable - 30_000_000) * 0.05;
      } else if (annualTaxable <= 70_000_000) {
        specialDeduction = 3_100_000 + annualTaxable * 0.015;
      } else if (annualTaxable <= 120_000_000) {
        specialDeduction = 3_100_000 + annualTaxable * 0.005;
      } else {
        specialDeduction = 3_100_000;
      }
    } else if (dependents === 2) {
      if (annualTaxable <= 30_000_000) {
        specialDeduction = 3_600_000 + annualTaxable * 0.04;
      } else if (annualTaxable <= 45_000_000) {
        specialDeduction =
          3_600_000 +
          annualTaxable * 0.04 -
          (annualTaxable - 30_000_000) * 0.05;
      } else if (annualTaxable <= 70_000_000) {
        specialDeduction = 3_600_000 + annualTaxable * 0.02;
      } else {
        specialDeduction = 3_600_000 + annualTaxable * 0.01;
      }
    } else {
      if (annualTaxable <= 30_000_000) {
        specialDeduction = 5_000_000 + annualTaxable * 0.07;
      } else if (annualTaxable <= 45_000_000) {
        specialDeduction =
          5_000_000 +
          annualTaxable * 0.07 -
          (annualTaxable - 30_000_000) * 0.05;
      } else if (annualTaxable <= 70_000_000) {
        specialDeduction = 5_000_000 + annualTaxable * 0.05;
      } else {
        specialDeduction = 5_000_000 + annualTaxable * 0.03;
      }
      if (annualTaxable > 40_000_000) {
        specialDeduction += (annualTaxable - 40_000_000) * 0.04;
      }
    }
  }

  const taxBase = Math.max(
    0,
    annualTaxable -
      earnedIncomeDeduction -
      personalDeduction -
      pensionDeduction -
      specialDeduction
  );

  // 종합소득세 누진세율
  let calculatedTax = 0;
  if (taxBase <= 14_000_000) {
    calculatedTax = taxBase * 0.06;
  } else if (taxBase <= 50_000_000) {
    calculatedTax = 840_000 + (taxBase - 14_000_000) * 0.15;
  } else if (taxBase <= 88_000_000) {
    calculatedTax = 6_240_000 + (taxBase - 50_000_000) * 0.24;
  } else if (taxBase <= 150_000_000) {
    calculatedTax = 15_360_000 + (taxBase - 88_000_000) * 0.35;
  } else if (taxBase <= 300_000_000) {
    calculatedTax = 37_060_000 + (taxBase - 150_000_000) * 0.38;
  } else if (taxBase <= 500_000_000) {
    calculatedTax = 94_060_000 + (taxBase - 300_000_000) * 0.4;
  } else if (taxBase <= 1_000_000_000) {
    calculatedTax = 174_060_000 + (taxBase - 500_000_000) * 0.42;
  } else {
    calculatedTax = 384_060_000 + (taxBase - 1_000_000_000) * 0.45;
  }

  // 근로소득세액공제
  let taxCreditLimit = 740_000;
  if (annualTaxable <= 33_000_000) {
    taxCreditLimit = 740_000;
  } else if (annualTaxable <= 70_000_000) {
    taxCreditLimit = Math.max(660_000, 740_000 - (annualTaxable - 33_000_000) * 0.008);
  } else if (annualTaxable <= 120_000_000) {
    taxCreditLimit = Math.max(500_000, 660_000 - (annualTaxable - 70_000_000) * 0.5);
  } else {
    taxCreditLimit = Math.max(200_000, 500_000 - (annualTaxable - 120_000_000) * 0.5);
  }

  const rawEarnedCredit =
    calculatedTax <= 1_300_000
      ? calculatedTax * 0.55
      : 715_000 + (calculatedTax - 1_300_000) * 0.3;
  const earnedTaxCredit = Math.min(rawEarnedCredit, taxCreditLimit);

  // 자녀세액공제 (2025년 개정: 첫째 25만, 둘째 30만(합 55만), 셋째 이후 각 40만)
  const children = clamp(Math.round(input.childrenUnder20 || 0), 0, Math.max(0, dependents - 1));
  let childCredit = 0;
  if (children === 1) childCredit = 250_000;
  else if (children === 2) childCredit = 550_000;
  else if (children >= 3) childCredit = 550_000 + (children - 2) * 400_000;

  const annualIncomeTax = Math.max(0, calculatedTax - earnedTaxCredit - childCredit);
  // 월 과세급여 106만원 이하 소액부징수 근사 적용
  const incomeTax = monthlyTaxable <= 1_060_000 ? 0 : floorTo10(annualIncomeTax / 12);
  const localIncomeTax = floorTo10(incomeTax * 0.1);

  const totalDeductions =
    nationalPension +
    healthInsurance +
    longTermCare +
    employmentInsurance +
    incomeTax +
    localIncomeTax;

  const monthlyNet = Math.max(0, monthlyGross - totalDeductions);
  const annualNet = monthlyNet * (input.mode === 'annual' && input.severanceIncluded ? 13 : 12);
  const effectiveDeductionRate =
    monthlyGross > 0 ? Number(((totalDeductions / monthlyGross) * 100).toFixed(1)) : 0;

  return {
    monthlyGross,
    monthlyTaxable,
    nationalPension,
    healthInsurance,
    longTermCare,
    employmentInsurance,
    incomeTax,
    localIncomeTax,
    totalDeductions,
    monthlyNet,
    annualNet,
    effectiveDeductionRate,
  };
}

/**
 * 2. 주휴수당 계산기
 */
export function calculateHolidayPay(input: HolidayPayInput): HolidayPayResult {
  const hourlyWage = Math.max(0, input.hourlyWage || 0);
  const weeklyHours = clamp(input.weeklyHours || 0, 0, 168);

  const isEligible = weeklyHours >= 15;
  const weeklyBasePay = Math.round(hourlyWage * weeklyHours);
  const weeklyHolidayHours = isEligible ? Math.min(weeklyHours, 40) / 5 : 0;
  const weeklyHolidayPay = Math.round(weeklyHolidayHours * hourlyWage);
  const weeklyTotalPay = weeklyBasePay + weeklyHolidayPay;
  const effectiveHourlyWage =
    weeklyHours > 0 ? Math.round(weeklyTotalPay / weeklyHours) : 0;

  // 월 환산 주수: 365 / 12 / 7 ≈ 4.345238
  const monthlyEstimatedGross = Math.round(weeklyTotalPay * (365 / 12 / 7));

  let taxRate = 0;
  if (input.taxType === 'freelance_3_3') taxRate = 0.033;
  else if (input.taxType === 'four_insurances') taxRate = 0.094; // 국민 4.5 + 건보 3.545 + 장요 0.459 + 고용 0.9 ≈ 9.4%

  const monthlyTaxAmount = Math.round(monthlyEstimatedGross * taxRate);
  const monthlyEstimatedNet = Math.max(0, monthlyEstimatedGross - monthlyTaxAmount);

  return {
    isEligible,
    weeklyBasePay,
    weeklyHolidayHours: Number(weeklyHolidayHours.toFixed(2)),
    weeklyHolidayPay,
    weeklyTotalPay,
    effectiveHourlyWage,
    monthlyEstimatedGross,
    monthlyTaxAmount,
    monthlyEstimatedNet,
  };
}

/**
 * 두 날짜(YYYY-MM-DD) 사이의 일수 계산
 */
export function diffCalendarDays(startStr: string, endStr: string): number {
  const s = new Date(`${startStr}T00:00:00`);
  const e = new Date(`${endStr}T00:00:00`);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return -1;
  return Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
}

/**
 * 퇴직일 직전 3개월 실제 일수 계산
 */
export function getThreeMonthDays(endStr: string): number {
  const e = new Date(`${endStr}T00:00:00`);
  if (Number.isNaN(e.getTime())) return 91;
  const threeMonthsAgo = new Date(e);
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
  const days = Math.round((e.getTime() - threeMonthsAgo.getTime()) / (1000 * 60 * 60 * 24));
  return clamp(days, 89, 92);
}

/**
 * 3. 퇴직금 계산기
 */
export function calculateSeverance(input: SeveranceInput): SeveranceResult {
  const totalDays = diffCalendarDays(input.startDate, input.endDate);
  if (totalDays < 0) {
    return {
      isValidDates: false,
      isEligible: false,
      totalDays: 0,
      yearsDisplay: '0년 0개월 0일',
      threeMonthDays: 91,
      averageDailyWage: 0,
      appliedDailyWage: 0,
      usedOrdinaryWage: false,
      estimatedSeveranceGross: 0,
      estimatedSeveranceTax: 0,
      estimatedSeveranceNet: 0,
    };
  }

  const isEligible = totalDays >= 365;
  const years = Math.floor(totalDays / 365);
  const remAfterYears = totalDays % 365;
  const months = Math.floor(remAfterYears / 30);
  const days = remAfterYears % 30;
  const yearsDisplay = `${years}년 ${months}개월 ${days}일`;

  const threeMonthDays = getThreeMonthDays(input.endDate);
  const totalThreeMonthComp =
    Math.max(0, input.threeMonthWages || 0) +
    Math.max(0, input.annualBonus || 0) * (3 / 12) +
    Math.max(0, input.unusedLeavePay || 0) * (3 / 12);

  const averageDailyWage =
    threeMonthDays > 0 ? Math.round(totalThreeMonthComp / threeMonthDays) : 0;

  const ordinary = Math.max(0, input.ordinaryDailyWage || 0);
  const usedOrdinaryWage = ordinary > averageDailyWage;
  const appliedDailyWage = usedOrdinaryWage ? ordinary : averageDailyWage;

  const estimatedSeveranceGross = isEligible
    ? Math.round(appliedDailyWage * 30 * (totalDays / 365))
    : 0;

  // 개정 퇴직소득세 근사 계산 (2023년~ 근속연수공제 상향 반영)
  let estimatedSeveranceTax = 0;
  if (estimatedSeveranceGross > 0) {
    const serviceYears = Math.max(1, Math.ceil(totalDays / 365));
    let serviceYearDeduction = 0;
    if (serviceYears <= 5) serviceYearDeduction = serviceYears * 1_000_000;
    else if (serviceYears <= 10)
      serviceYearDeduction = 5_000_000 + (serviceYears - 5) * 2_000_000;
    else if (serviceYears <= 20)
      serviceYearDeduction = 15_000_000 + (serviceYears - 10) * 2_500_000;
    else serviceYearDeduction = 40_000_000 + (serviceYears - 20) * 3_000_000;

    const convertedSalary = Math.max(
      0,
      ((estimatedSeveranceGross - serviceYearDeduction) / serviceYears) * 12
    );

    // 환산급여공제
    let convertedDeduction = 0;
    if (convertedSalary <= 8_000_000) convertedDeduction = convertedSalary;
    else if (convertedSalary <= 70_000_000)
      convertedDeduction = 8_000_000 + (convertedSalary - 8_000_000) * 0.6;
    else if (convertedSalary <= 100_000_000)
      convertedDeduction = 45_200_000 + (convertedSalary - 70_000_000) * 0.55;
    else if (convertedSalary <= 300_000_000)
      convertedDeduction = 61_700_000 + (convertedSalary - 100_000_000) * 0.45;
    else convertedDeduction = 151_700_000 + (convertedSalary - 300_000_000) * 0.35;

    const retTaxBase = Math.max(0, convertedSalary - convertedDeduction);
    let convertedTax = 0;
    if (retTaxBase <= 14_000_000) convertedTax = retTaxBase * 0.06;
    else if (retTaxBase <= 50_000_000)
      convertedTax = 840_000 + (retTaxBase - 14_000_000) * 0.15;
    else if (retTaxBase <= 88_000_000)
      convertedTax = 6_240_000 + (retTaxBase - 50_000_000) * 0.24;
    else if (retTaxBase <= 150_000_000)
      convertedTax = 15_360_000 + (retTaxBase - 88_000_000) * 0.35;
    else convertedTax = 37_060_000 + (retTaxBase - 150_000_000) * 0.38;

    const incomeTax = floorTo10((convertedTax / 12) * serviceYears);
    const localTax = floorTo10(incomeTax * 0.1);
    estimatedSeveranceTax = incomeTax + localTax;
  }

  const estimatedSeveranceNet = Math.max(0, estimatedSeveranceGross - estimatedSeveranceTax);

  return {
    isValidDates: true,
    isEligible,
    totalDays,
    yearsDisplay,
    threeMonthDays,
    averageDailyWage,
    appliedDailyWage,
    usedOrdinaryWage,
    estimatedSeveranceGross,
    estimatedSeveranceTax,
    estimatedSeveranceNet,
  };
}

/**
 * 4. 실업급여(구직급여) 계산기
 */
export function calculateUnemployment(input: UnemploymentInput): UnemploymentResult {
  const avgMonthlyWage = Math.max(0, input.avgMonthlyWage || 0);
  const dailyWorkHours = clamp(input.dailyWorkHours || 8, 1, 8);

  // 1일 평균임금 = 3개월 급여 / 91일
  const dailyAvgWage = Math.round((avgMonthlyWage * 3) / 91);
  const rawDailyBenefit = Math.round(dailyAvgWage * 0.6);

  // 2025년 상한 66,000원, 최저시급 10,030 * 80% * 시간
  // 2026년 상한 68,100원(예시 연동), 최저시급 10,320 * 80% * 시간
  const minHourly = input.referenceYear === '2026' ? 10_320 : 10_030;
  const upperLimit = input.referenceYear === '2026' ? 68_100 : 66_000;
  const lowerLimit = Math.round(minHourly * 0.8 * dailyWorkHours);

  let appliedDailyBenefit = rawDailyBenefit;
  let limitStatus: UnemploymentResult['limitStatus'] = 'normal';

  if (avgMonthlyWage <= 0) {
    appliedDailyBenefit = 0;
  } else if (rawDailyBenefit >= upperLimit) {
    appliedDailyBenefit = upperLimit;
    limitStatus = 'upper';
  } else if (rawDailyBenefit <= lowerLimit) {
    appliedDailyBenefit = lowerLimit;
    limitStatus = 'lower';
  }

  // 소정급여일수표
  const daysTableUnder50: Record<UnemploymentInput['insuredPeriod'], number> = {
    under1y: 120,
    '1to3y': 150,
    '3to5y': 180,
    '5to10y': 210,
    over10y: 240,
  };
  const daysTableOver50: Record<UnemploymentInput['insuredPeriod'], number> = {
    under1y: 120,
    '1to3y': 180,
    '3to5y': 210,
    '5to10y': 240,
    over10y: 270,
  };

  const benefitDays =
    input.ageGroup === 'over50_or_disabled'
      ? daysTableOver50[input.insuredPeriod]
      : daysTableUnder50[input.insuredPeriod];

  const monthlyEstimatedBenefit = appliedDailyBenefit * 30;
  const totalEstimatedBenefit = appliedDailyBenefit * benefitDays;

  return {
    dailyAvgWage,
    rawDailyBenefit,
    upperLimit,
    lowerLimit,
    appliedDailyBenefit,
    limitStatus,
    benefitDays,
    monthlyEstimatedBenefit,
    totalEstimatedBenefit,
  };
}

/**
 * 5. 대출 이자 & DSR 계산기
 */
export function calculateLoanDsr(input: LoanDsrInput): LoanDsrResult {
  const principal = Math.max(0, input.principal || 0);
  const baseRate = Math.max(0, input.annualRate || 0);
  const stressRate = Math.max(0, input.stressRateAdd || 0);
  const effectiveAnnualRate = baseRate + stressRate;
  const termMonths = clamp(Math.round(input.termMonths || 12), 1, 600);
  const graceMonths = clamp(Math.round(input.graceMonths || 0), 0, Math.max(0, termMonths - 1));
  const amortMonths = Math.max(1, termMonths - graceMonths);

  const monthlyRate = baseRate / 100 / 12;
  const schedule: LoanScheduleRow[] = [];

  let balance = principal;
  let totalInterest = 0;

  if (principal > 0) {
    if (input.repaymentType === 'equal_principal_interest') {
      const pmt =
        monthlyRate === 0
          ? principal / amortMonths
          : (principal * monthlyRate * Math.pow(1 + monthlyRate, amortMonths)) /
            (Math.pow(1 + monthlyRate, amortMonths) - 1);

      for (let m = 1; m <= termMonths; m++) {
        const interestPart = balance * monthlyRate;
        if (m <= graceMonths) {
          totalInterest += interestPart;
          schedule.push({
            month: m,
            payment: Math.round(interestPart),
            principalPart: 0,
            interestPart: Math.round(interestPart),
            remainingBalance: Math.round(balance),
          });
        } else {
          const isLast = m === termMonths;
          const principalPart = isLast ? balance : Math.min(balance, pmt - interestPart);
          const payment = principalPart + interestPart;
          balance = Math.max(0, balance - principalPart);
          totalInterest += interestPart;
          schedule.push({
            month: m,
            payment: Math.round(payment),
            principalPart: Math.round(principalPart),
            interestPart: Math.round(interestPart),
            remainingBalance: Math.round(balance),
          });
        }
      }
    } else if (input.repaymentType === 'equal_principal') {
      const fixedPrincipal = principal / amortMonths;
      for (let m = 1; m <= termMonths; m++) {
        const interestPart = balance * monthlyRate;
        if (m <= graceMonths) {
          totalInterest += interestPart;
          schedule.push({
            month: m,
            payment: Math.round(interestPart),
            principalPart: 0,
            interestPart: Math.round(interestPart),
            remainingBalance: Math.round(balance),
          });
        } else {
          const isLast = m === termMonths;
          const principalPart = isLast ? balance : Math.min(balance, fixedPrincipal);
          const payment = principalPart + interestPart;
          balance = Math.max(0, balance - principalPart);
          totalInterest += interestPart;
          schedule.push({
            month: m,
            payment: Math.round(payment),
            principalPart: Math.round(principalPart),
            interestPart: Math.round(interestPart),
            remainingBalance: Math.round(balance),
          });
        }
      }
    } else if (input.repaymentType === 'graduated') {
      // 체증식 분할상환: 상환기간(amortMonths) 동안 월 원금 상환액이 선형 증가 (P_k = P * 2k / (N*(N+1)))
      const denom = (amortMonths * (amortMonths + 1)) / 2;
      for (let m = 1; m <= termMonths; m++) {
        const interestPart = balance * monthlyRate;
        if (m <= graceMonths) {
          totalInterest += interestPart;
          schedule.push({
            month: m,
            payment: Math.round(interestPart),
            principalPart: 0,
            interestPart: Math.round(interestPart),
            remainingBalance: Math.round(balance),
          });
        } else {
          const k = m - graceMonths;
          const isLast = m === termMonths;
          const targetPrincipal = principal * (k / denom);
          const principalPart = isLast ? balance : Math.min(balance, targetPrincipal);
          const payment = principalPart + interestPart;
          balance = Math.max(0, balance - principalPart);
          totalInterest += interestPart;
          schedule.push({
            month: m,
            payment: Math.round(payment),
            principalPart: Math.round(principalPart),
            interestPart: Math.round(interestPart),
            remainingBalance: Math.round(balance),
          });
        }
      }
    } else {
      // 만기일시상환
      for (let m = 1; m <= termMonths; m++) {
        const interestPart = balance * monthlyRate;
        const isLast = m === termMonths;
        const principalPart = isLast ? balance : 0;
        const payment = interestPart + principalPart;
        if (isLast) balance = 0;
        totalInterest += interestPart;
        schedule.push({
          month: m,
          payment: Math.round(payment),
          principalPart: Math.round(principalPart),
          interestPart: Math.round(interestPart),
          remainingBalance: Math.round(balance),
        });
      }
    }
  }

  const totalInterestRounded = Math.round(totalInterest);
  const totalRepayment = principal + totalInterestRounded;
  const firstMonthPayment = schedule[0]?.payment ?? 0;
  const lastMonthPayment = schedule[schedule.length - 1]?.payment ?? 0;
  const avgMonthlyPayment = termMonths > 0 ? Math.round(totalRepayment / termMonths) : 0;

  // DSR 계산 (스트레스 금리 가산 반영한 연간 원리금 상환액 기준)
  let annualNewDebtPayment = 0;
  if (principal > 0) {
    const stressMonthlyRate = effectiveAnnualRate / 100 / 12;
    if (input.repaymentType === 'bullet') {
      // 만기일시상환은 DSR 산정 시 가상만기 반영
      const dsrYears = Math.min(5, Math.max(1, termMonths / 12));
      annualNewDebtPayment = Math.round(
        principal / dsrYears + principal * (effectiveAnnualRate / 100)
      );
    } else if (input.repaymentType === 'equal_principal_interest') {
      const pmtStress =
        stressMonthlyRate === 0
          ? principal / amortMonths
          : (principal * stressMonthlyRate * Math.pow(1 + stressMonthlyRate, amortMonths)) /
            (Math.pow(1 + stressMonthlyRate, amortMonths) - 1);
      annualNewDebtPayment = Math.round(pmtStress * 12);
    } else if (input.repaymentType === 'graduated') {
      // 체증식 분할상환 DSR: 전 기간 스트레스 금리 적용 총 상환액의 연평균 원리금
      let stressBal = principal;
      let stressInterestSum = 0;
      const denom = (amortMonths * (amortMonths + 1)) / 2;
      for (let m = 1; m <= termMonths; m++) {
        const iPart = stressBal * stressMonthlyRate;
        stressInterestSum += iPart;
        if (m > graceMonths) {
          const k = m - graceMonths;
          const pPart = m === termMonths ? stressBal : Math.min(stressBal, principal * (k / denom));
          stressBal = Math.max(0, stressBal - pPart);
        }
      }
      annualNewDebtPayment = Math.round((principal + stressInterestSum) / (termMonths / 12));
    } else {
      // 원금균등: 연 원금상환액 + 연평균 이자(또는 첫해 이자)
      const annualPrincipal = principal / (amortMonths / 12);
      const firstYearAvgInterest =
        principal * (effectiveAnnualRate / 100) * (1 - 0.5 / Math.max(1, amortMonths / 12));
      annualNewDebtPayment = Math.round(annualPrincipal + Math.max(0, firstYearAvgInterest));
    }
  }

  const annualIncome = Math.max(0, input.annualIncome || 0);
  const existingAnnual = Math.max(0, input.existingAnnualDebtPayment || 0);
  const totalAnnualDebtPayment = annualNewDebtPayment + existingAnnual;
  const dsrPercent =
    annualIncome > 0
      ? Number(((totalAnnualDebtPayment / annualIncome) * 100).toFixed(2))
      : 0;

  let dsrStatus: LoanDsrResult['dsrStatus'] = 'safe';
  if (dsrPercent > 50) dsrStatus = 'over_nonbank';
  else if (dsrPercent > 40) dsrStatus = 'over_bank';
  else if (dsrPercent > 30) dsrStatus = 'caution';

  const maxAnnualPaymentAt40 = Math.max(0, annualIncome * 0.4 - existingAnnual);
  const maxMonthlyPaymentAt40Dsr = Math.round(maxAnnualPaymentAt40 / 12);

  return {
    firstMonthPayment,
    lastMonthPayment,
    avgMonthlyPayment,
    totalInterest: totalInterestRounded,
    totalRepayment,
    annualNewDebtPayment,
    totalAnnualDebtPayment,
    dsrPercent,
    dsrStatus,
    maxMonthlyPaymentAt40Dsr,
    schedulePreview: schedule,
  };
}

/**
 * 6. 부동산 취득세 계산기 (지방세법 기준)
 */
export function calculateAcquisitionTax(input: AcquisitionTaxInput): AcquisitionTaxResult {
  const price = Math.max(0, input.price || 0);

  if (price === 0) {
    return {
      acquisitionTaxRate: 0,
      localEducationTaxRate: 0,
      ruralSpecialTaxRate: 0,
      baseAcquisitionTax: 0,
      firstHomeDiscount: 0,
      acquisitionTax: 0,
      localEducationTax: 0,
      ruralSpecialTax: 0,
      totalTax: 0,
      effectiveTotalRate: 0,
    };
  }

  let acquisitionTaxRate = 1;
  let localEducationTaxRate = 0.1;
  let ruralSpecialTaxRate = 0;

  if (input.propertyType === 'house') {
    const isHeavy2House = input.houseCount === 2 && input.isRegulatedArea;
    const isHeavy3House = input.houseCount === 3;
    const isHeavy4House = input.houseCount >= 4;

    if (isHeavy4House || (isHeavy3House && input.isRegulatedArea)) {
      // 12% 중과
      acquisitionTaxRate = 12;
      localEducationTaxRate = 0.4;
      ruralSpecialTaxRate = input.isOver85Sqm ? 1.0 : 0;
    } else if (isHeavy2House || (isHeavy3House && !input.isRegulatedArea)) {
      // 8% 중과
      acquisitionTaxRate = 8;
      localEducationTaxRate = 0.4;
      ruralSpecialTaxRate = input.isOver85Sqm ? 0.6 : 0;
    } else {
      // 일반 세율 (1주택 또는 비조정 2주택)
      if (price <= 600_000_000) {
        acquisitionTaxRate = 1;
      } else if (price <= 900_000_000) {
        const priceInEok = price / 100_000_000;
        const rawRate = (priceInEok * 2) / 3 - 3;
        acquisitionTaxRate = Number(rawRate.toFixed(2));
      } else {
        acquisitionTaxRate = 3;
      }
      localEducationTaxRate = Number((acquisitionTaxRate * 0.1).toFixed(3));
      ruralSpecialTaxRate = input.isOver85Sqm ? 0.2 : 0;
    }
  } else if (input.propertyType === 'officetel') {
    acquisitionTaxRate = 4;
    localEducationTaxRate = 0.4;
    ruralSpecialTaxRate = 0.2;
  } else {
    // 토지·상가(그 외)
    acquisitionTaxRate = 4;
    localEducationTaxRate = 0.4;
    ruralSpecialTaxRate = 0.2;
  }

  const baseAcquisitionTax = Math.round(price * (acquisitionTaxRate / 100));

  // 생애최초 주택 구입 감면: 1주택, 실거래가 12억 이하 시 최대 200만원 감면
  let firstHomeDiscount = 0;
  if (
    input.propertyType === 'house' &&
    input.houseCount === 1 &&
    input.isFirstHome &&
    price <= 1_200_000_000
  ) {
    firstHomeDiscount = Math.min(baseAcquisitionTax, 2_000_000);
  }

  const acquisitionTax = Math.max(0, baseAcquisitionTax - firstHomeDiscount);
  const localEducationTax = Math.round(price * (localEducationTaxRate / 100));
  const ruralSpecialTax = Math.round(price * (ruralSpecialTaxRate / 100));
  const totalTax = acquisitionTax + localEducationTax + ruralSpecialTax;
  const effectiveTotalRate = Number(((totalTax / price) * 100).toFixed(2));

  return {
    acquisitionTaxRate,
    localEducationTaxRate,
    ruralSpecialTaxRate,
    baseAcquisitionTax,
    firstHomeDiscount,
    acquisitionTax,
    localEducationTax,
    ruralSpecialTax,
    totalTax,
    effectiveTotalRate,
  };
}
