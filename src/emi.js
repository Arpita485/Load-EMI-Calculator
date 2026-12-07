// Pure logic, no React. Like a Java service class: easy to unit test.

// Check the inputs. Returns an object like { amount: 'message' }; empty object = all valid.
export function validate({ amount, rate, tenure, unit }) {
  const errors = {};
  const a = Number(amount);
  const r = Number(rate);
  const t = Number(tenure);
  const months = t * (unit === 'years' ? 12 : 1);

  if (!Number.isFinite(a) || a <= 0) errors.amount = 'Enter an amount greater than 0.';
  if (rate === '' || !Number.isFinite(r) || r < 0 || r > 100) errors.rate = 'Enter a rate between 0 and 100.';
  if (!Number.isInteger(t) || t <= 0 || months > 600) errors.tenure = 'Enter a whole number (max 50 years or 600 months).';
  return errors;
}

// EMI = P * r * (1+r)^n / ((1+r)^n - 1)
// P = principal, r = monthly rate (annual % / 12 / 100), n = number of months
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const emi = r === 0
    ? principal / months // 0% interest: just split equally
    : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}
