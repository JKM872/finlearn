// Financial calculation utilities based on numpy-financial

/**
 * Calculate Future Value
 * FV = PV * (1 + r)^n + PMT * (((1 + r)^n - 1) / r)
 */
export function fv(rate: number, nper: number, pmt: number, pv: number = 0): number {
  if (rate === 0) {
    return -(pv + pmt * nper);
  }
  const factor = Math.pow(1 + rate, nper);
  return -(pv * factor + pmt * ((factor - 1) / rate));
}

/**
 * Calculate Present Value
 * PV = FV / (1 + r)^n - PMT * (((1 + r)^n - 1) / r) / (1 + r)^n
 */
export function pv(rate: number, nper: number, pmt: number, fv: number = 0): number {
  if (rate === 0) {
    return -(fv + pmt * nper);
  }
  const factor = Math.pow(1 + rate, nper);
  return -(fv + pmt * ((factor - 1) / rate)) / factor;
}

/**
 * Calculate Payment (PMT)
 * PMT = (PV * r * (1 + r)^n) / ((1 + r)^n - 1)
 */
export function pmt(rate: number, nper: number, pv: number, fv: number = 0): number {
  if (rate === 0) {
    return -(pv + fv) / nper;
  }
  const factor = Math.pow(1 + rate, nper);
  return -(pv * factor + fv) * rate / (factor - 1);
}

/**
 * Calculate Net Present Value
 * NPV = Σ (CFt / (1 + r)^t)
 */
export function npv(rate: number, cashflows: number[]): number {
  return cashflows.reduce((acc, cf, i) => {
    return acc + cf / Math.pow(1 + rate, i);
  }, 0);
}

/**
 * Calculate Internal Rate of Return (Newton-Raphson method)
 */
export function irr(cashflows: number[], guess: number = 0.1): number {
  const maxIterations = 100;
  const tolerance = 1e-10;
  
  let rate = guess;
  
  for (let i = 0; i < maxIterations; i++) {
    let npvValue = 0;
    let derivative = 0;
    
    for (let j = 0; j < cashflows.length; j++) {
      const factor = Math.pow(1 + rate, j);
      npvValue += cashflows[j] / factor;
      derivative -= j * cashflows[j] / Math.pow(1 + rate, j + 1);
    }
    
    const newRate = rate - npvValue / derivative;
    
    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }
    
    rate = newRate;
  }
  
  return rate;
}

/**
 * Calculate Interest Portion of Payment
 */
export function ipmt(rate: number, per: number, nper: number, pv: number): number {
  const payment = pmt(rate, nper, pv);
  const fvBefore = fv(rate, per - 1, payment, pv);
  return fvBefore * rate;
}

/**
 * Calculate Principal Portion of Payment
 */
export function ppmt(rate: number, per: number, nper: number, pv: number): number {
  const payment = pmt(rate, nper, pv);
  const interestPortion = ipmt(rate, per, nper, pv);
  return payment - interestPortion;
}

/**
 * Generate Amortization Schedule
 */
export interface AmortizationRow {
  period: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export function amortizationSchedule(
  principal: number,
  annualRate: number,
  years: number,
  paymentsPerYear: number = 12
): AmortizationRow[] {
  const rate = annualRate / paymentsPerYear;
  const nper = years * paymentsPerYear;
  const payment = -pmt(rate, nper, principal);
  
  const schedule: AmortizationRow[] = [];
  let balance = principal;
  
  for (let i = 1; i <= nper; i++) {
    const interest = balance * rate;
    const principalPaid = payment - interest;
    balance -= principalPaid;
    
    schedule.push({
      period: i,
      payment: Math.round(payment * 100) / 100,
      principal: Math.round(principalPaid * 100) / 100,
      interest: Math.round(interest * 100) / 100,
      balance: Math.max(0, Math.round(balance * 100) / 100),
    });
  }
  
  return schedule;
}

/**
 * Calculate compound interest
 */
export function compoundInterest(
  principal: number,
  rate: number,
  time: number,
  n: number = 12
): number {
  return principal * Math.pow(1 + rate / n, n * time);
}

/**
 * Calculate simple interest
 */
export function simpleInterest(
  principal: number,
  rate: number,
  time: number
): number {
  return principal * (1 + rate * time);
}

/**
 * Calculate ROI (Return on Investment)
 */
export function roi(gain: number, cost: number): number {
  return ((gain - cost) / cost) * 100;
}

/**
 * Calculate CAGR (Compound Annual Growth Rate)
 */
export function cagr(beginningValue: number, endingValue: number, years: number): number {
  return (Math.pow(endingValue / beginningValue, 1 / years) - 1) * 100;
}

/**
 * Calculate payback period
 */
export function paybackPeriod(investment: number, annualCashflow: number): number {
  return investment / annualCashflow;
}

/**
 * Format currency (PLN)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
  }).format(amount);
}

/**
 * Format percentage
 */
export function formatPercent(value: number, decimals: number = 2): string {
  return `${value.toFixed(decimals)}%`;
}
