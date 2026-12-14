// Pure JavaScript EMI logic — no backend required.

export const LIMITS = {
  amount: { min: 1000, max: 100000000 },
  rate: { min: 0, max: 50 },
  tenureYears: { min: 1, max: 30 },
  tenureMonths: { min: 1, max: 360 },
};

/**
 * Calculate EMI using the standard reducing-balance formula:
 *   EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
 * where r is the monthly interest rate and n is the number of months.
 * A 0% rate falls back to P / n.
 */
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  let emi;

  if (r === 0) {
    emi = principal / months;
  } else {
    const factor = Math.pow(1 + r, months);
    emi = (principal * r * factor) / (factor - 1);
  }

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return { emi, totalInterest, totalPayment };
}

/**
 * Validate raw string inputs. Returns an object of field -> error message.
 * An empty object means the inputs are valid.
 */
export function validateInputs({ amount, rate, tenure, tenureUnit }) {
  const errors = {};

  const check = (field, value, { min, max }, label, suffix = '') => {
    if (value === '' || value === null || value === undefined) {
      errors[field] = `${label} is required.`;
      return;
    }
    const num = Number(value);
    if (Number.isNaN(num)) {
      errors[field] = `${label} must be a number.`;
    } else if (num < min || num > max) {
      errors[field] = `${label} must be between ${min.toLocaleString('en-IN')} and ${max.toLocaleString('en-IN')}${suffix}.`;
    }
  };

  check('amount', amount, LIMITS.amount, 'Loan amount');
  check('rate', rate, LIMITS.rate, 'Interest rate', '%');

  const tenureLimits = tenureUnit === 'years' ? LIMITS.tenureYears : LIMITS.tenureMonths;
  check('tenure', tenure, tenureLimits, 'Tenure', ` ${tenureUnit}`);

  if (!errors.tenure && !Number.isInteger(Number(tenure))) {
    errors.tenure = 'Tenure must be a whole number.';
  }

  return errors;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value);
}
