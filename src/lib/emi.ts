export interface EmiResult {
  readonly principal: number;
  readonly monthlyEmi: number;
  readonly totalInterest: number;
  readonly totalPayment: number;
}

export function calculateEmi(
  propertyPrice: number,
  downPaymentPercent: number,
  annualInterestRate: number,
  tenureYears: number
): EmiResult {
  const safePrice = Math.max(0, propertyPrice);
  const safeDownPct = Math.min(90, Math.max(0, downPaymentPercent));
  const principal = safePrice * (1 - safeDownPct / 100);
  const months = Math.max(1, Math.round(tenureYears * 12));
  const monthlyRate = Math.max(0, annualInterestRate) / 12 / 100;

  if (principal === 0) {
    return { principal: 0, monthlyEmi: 0, totalInterest: 0, totalPayment: 0 };
  }

  if (monthlyRate === 0) {
    const monthlyEmi = principal / months;
    return {
      principal,
      monthlyEmi,
      totalInterest: 0,
      totalPayment: principal,
    };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = monthlyEmi * months;
  const totalInterest = totalPayment - principal;

  return {
    principal,
    monthlyEmi,
    totalInterest,
    totalPayment,
  };
}
