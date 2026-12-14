import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSalary,
  calculateHolidayPay,
  calculateSeverance,
  calculateUnemployment,
  calculateLoanDsr,
  calculateAcquisitionTax,
  formatKoreanUnits,
} from './calculators';

test('연봉 실수령액: 연봉 5,000만원, 비과세 20만원, 본인 1인 기준', () => {
  const res = calculateSalary({
    mode: 'annual',
    amount: 50_000_000,
    nonTaxableMonthly: 200_000,
    dependents: 1,
    childrenUnder20: 0,
    severanceIncluded: false,
    pensionYear: '2025',
  });

  assert.equal(res.monthlyGross, 4_166_666);
  assert.equal(res.monthlyTaxable, 3_966_666);
  assert.equal(res.nationalPension, 178_490);
  assert.equal(res.healthInsurance, 140_610);
  assert.equal(res.employmentInsurance, 35_690);
  assert.ok(res.monthlyNet > 3_500_000 && res.monthlyNet < 3_650_000);
  assert.equal(res.monthlyGross - res.totalDeductions, res.monthlyNet);
});

test('연봉 실수령액: 퇴직금 포함(/13) 및 부양가족 증가 시 소득세 감소', () => {
  const base = calculateSalary({
    mode: 'annual',
    amount: 60_000_000,
    nonTaxableMonthly: 200_000,
    dependents: 1,
    childrenUnder20: 0,
    severanceIncluded: false,
    pensionYear: '2025',
  });

  const withFamily = calculateSalary({
    mode: 'annual',
    amount: 60_000_000,
    nonTaxableMonthly: 200_000,
    dependents: 3,
    childrenUnder20: 2,
    severanceIncluded: false,
    pensionYear: '2025',
  });

  const div13 = calculateSalary({
    mode: 'annual',
    amount: 60_000_000,
    nonTaxableMonthly: 200_000,
    dependents: 1,
    childrenUnder20: 0,
    severanceIncluded: true,
    pensionYear: '2025',
  });

  assert.ok(withFamily.incomeTax < base.incomeTax);
  assert.equal(div13.monthlyGross, Math.floor(60_000_000 / 13));
});

test('주휴수당: 주 15시간 미만은 미발생, 40시간은 8시간분 지급', () => {
  const ineligible = calculateHolidayPay({
    hourlyWage: 10_030,
    weeklyHours: 14,
    taxType: 'none',
  });
  assert.equal(ineligible.isEligible, false);
  assert.equal(ineligible.weeklyHolidayPay, 0);
  assert.equal(ineligible.weeklyTotalPay, 140_420);

  const fullTime = calculateHolidayPay({
    hourlyWage: 10_030,
    weeklyHours: 40,
    taxType: 'none',
  });
  assert.equal(fullTime.isEligible, true);
  assert.equal(fullTime.weeklyHolidayHours, 8);
  assert.equal(fullTime.weeklyHolidayPay, 80_240);
  assert.equal(fullTime.weeklyTotalPay, 481_440);
});

test('퇴직금: 1년 미만 미발생 및 3년 근무 시 정확 산출', () => {
  const underYear = calculateSeverance({
    startDate: '2025-01-01',
    endDate: '2025-12-01',
    threeMonthWages: 9_000_000,
    annualBonus: 0,
    unusedLeavePay: 0,
  });
  assert.equal(underYear.isEligible, false);
  assert.equal(underYear.estimatedSeveranceGross, 0);

  const threeYears = calculateSeverance({
    startDate: '2023-01-01',
    endDate: '2026-01-01',
    threeMonthWages: 9_200_000,
    annualBonus: 4_000_000,
    unusedLeavePay: 0,
  });
  assert.equal(threeYears.isEligible, true);
  assert.equal(threeYears.totalDays, 1096);
  assert.ok(threeYears.estimatedSeveranceGross > 9_000_000);
  assert.ok(threeYears.estimatedSeveranceNet <= threeYears.estimatedSeveranceGross);
});

test('실업급여: 상한액(66,000원) 및 50세 이상 소정급여일수 적용', () => {
  const highWage = calculateUnemployment({
    ageGroup: 'over50_or_disabled',
    insuredPeriod: 'over10y',
    avgMonthlyWage: 5_000_000,
    dailyWorkHours: 8,
    referenceYear: '2025',
  });

  assert.equal(highWage.limitStatus, 'upper');
  assert.equal(highWage.appliedDailyBenefit, 66_000);
  assert.equal(highWage.benefitDays, 270);
  assert.equal(highWage.totalEstimatedBenefit, 66_000 * 270);

  const lowWage = calculateUnemployment({
    ageGroup: 'under50',
    insuredPeriod: '1to3y',
    avgMonthlyWage: 2_100_000,
    dailyWorkHours: 8,
    referenceYear: '2025',
  });

  assert.equal(lowWage.limitStatus, 'lower');
  assert.equal(lowWage.appliedDailyBenefit, Math.round(10_030 * 0.8 * 8));
  assert.equal(lowWage.benefitDays, 150);
});

test('대출 이자 및 DSR: 원리금균등 월 납입액 및 DSR 40% 판별', () => {
  const res = calculateLoanDsr({
    principal: 300_000_000,
    annualRate: 4.0,
    termMonths: 360,
    graceMonths: 0,
    repaymentType: 'equal_principal_interest',
    annualIncome: 60_000_000,
    existingAnnualDebtPayment: 0,
    stressRateAdd: 0,
  });

  // 3억, 4%, 30년 원리금균등 월 납입금은 약 1,432,246원
  assert.ok(Math.abs(res.firstMonthPayment - 1_432_246) < 100);
  assert.equal(res.schedulePreview.length, 360);
  assert.equal(res.schedulePreview[359].remainingBalance, 0);
  // 연 상환 약 1,718.7만 / 6,000만 = 28.64% -> safe
  assert.equal(res.dsrStatus, 'safe');
  assert.ok(res.dsrPercent > 28 && res.dsrPercent < 29);

  const grad = calculateLoanDsr({
    principal: 300_000_000,
    annualRate: 4.0,
    termMonths: 360,
    graceMonths: 0,
    repaymentType: 'graduated',
    annualIncome: 60_000_000,
    existingAnnualDebtPayment: 0,
    stressRateAdd: 0,
  });

  // 체증식은 첫 달 납입금이 원리금균등보다 작고 마지막 달로 갈수록 증가하며 만기 잔액은 0원
  assert.ok(grad.firstMonthPayment < res.firstMonthPayment);
  assert.ok(grad.lastMonthPayment > grad.firstMonthPayment);
  assert.ok(grad.totalInterest > res.totalInterest);
  assert.equal(grad.schedulePreview.length, 360);
  assert.equal(grad.schedulePreview[359].remainingBalance, 0);
  assert.ok(grad.dsrPercent > 0);
});

test('부동산 취득세: 6억 1주택(1%), 7.5억 1주택(2%), 생애최초 감면, 조정 2주택(8%)', () => {
  const house6 = calculateAcquisitionTax({
    price: 600_000_000,
    propertyType: 'house',
    houseCount: 1,
    isRegulatedArea: false,
    isOver85Sqm: false,
    isFirstHome: false,
  });
  assert.equal(house6.acquisitionTaxRate, 1);
  assert.equal(house6.acquisitionTax, 6_000_000);
  assert.equal(house6.localEducationTax, 600_000);
  assert.equal(house6.ruralSpecialTax, 0);
  assert.equal(house6.totalTax, 6_600_000);

  const house75 = calculateAcquisitionTax({
    price: 750_000_000,
    propertyType: 'house',
    houseCount: 1,
    isRegulatedArea: false,
    isOver85Sqm: false,
    isFirstHome: false,
  });
  // (7.5 * 2/3 - 3)% = 2%
  assert.equal(house75.acquisitionTaxRate, 2);

  const firstHome = calculateAcquisitionTax({
    price: 600_000_000,
    propertyType: 'house',
    houseCount: 1,
    isRegulatedArea: false,
    isOver85Sqm: false,
    isFirstHome: true,
  });
  assert.equal(firstHome.firstHomeDiscount, 2_000_000);
  assert.equal(firstHome.acquisitionTax, 4_000_000);

  const reg2House = calculateAcquisitionTax({
    price: 600_000_000,
    propertyType: 'house',
    houseCount: 2,
    isRegulatedArea: true,
    isOver85Sqm: true,
    isFirstHome: false,
  });
  assert.equal(reg2House.acquisitionTaxRate, 8);
  assert.equal(reg2House.ruralSpecialTaxRate, 0.6);
});

test('한국어 금액 표기 유틸리티', () => {
  assert.equal(formatKoreanUnits(600_000_000), '6억원');
  assert.equal(formatKoreanUnits(350_000_000), '3억 5,000만원');
  assert.equal(formatKoreanUnits(481_440), '48만 1,440원');
});
