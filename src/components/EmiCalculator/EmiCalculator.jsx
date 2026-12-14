import { useMemo, useState } from 'react';
import InputField from '../InputField/InputField.jsx';
import ResultCard from '../ResultCard/ResultCard.jsx';
import { calculateEmi, validateInputs } from '../../utils/emi.js';
import './EmiCalculator.css';

const DEFAULTS = {
  amount: '500000',
  rate: '8.5',
  tenure: '5',
  tenureUnit: 'years',
};

function EmiCalculator() {
  const [form, setForm] = useState(DEFAULTS);
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => validateInputs(form), [form]);
  const isValid = Object.keys(errors).length === 0;

  const result = useMemo(() => {
    if (!isValid) return null;
    const months =
      form.tenureUnit === 'years' ? Number(form.tenure) * 12 : Number(form.tenure);
    return calculateEmi(Number(form.amount), Number(form.rate), months);
  }, [form, isValid]);

  const update = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const switchUnit = (unit) => {
    if (unit === form.tenureUnit) return;
    const current = Number(form.tenure);
    let converted = form.tenure;
    if (form.tenure !== '' && !Number.isNaN(current)) {
      converted =
        unit === 'months' ? String(current * 12) : String(Math.max(1, Math.round(current / 12)));
    }
    setForm((prev) => ({ ...prev, tenureUnit: unit, tenure: converted }));
  };

  const reset = () => {
    setForm(DEFAULTS);
    setTouched({});
  };

  // Show an error only after the user has edited that field
  const visibleError = (field) => (touched[field] ? errors[field] : undefined);

  return (
    <div className="emi-calculator">
      <header className="emi-calculator__header">
        <h1>Loan EMI Calculator</h1>
        <p>Work out your monthly instalment and total interest.</p>
      </header>

      <form className="emi-calculator__form" onSubmit={(e) => e.preventDefault()} noValidate>
        <InputField
          id="amount"
          label="Loan amount"
          prefix="₹"
          value={form.amount}
          onChange={update('amount')}
          error={visibleError('amount')}
          min="0"
          step="1000"
        />

        <InputField
          id="rate"
          label="Interest rate (per annum)"
          suffix="%"
          value={form.rate}
          onChange={update('rate')}
          error={visibleError('rate')}
          min="0"
          step="0.1"
        />

        <InputField
          id="tenure"
          label="Loan tenure"
          value={form.tenure}
          onChange={update('tenure')}
          error={visibleError('tenure')}
          min="1"
          step="1"
        >
          <div className="emi-calculator__toggle" role="group" aria-label="Tenure unit">
            {['years', 'months'].map((unit) => (
              <button
                key={unit}
                type="button"
                className={form.tenureUnit === unit ? 'is-active' : ''}
                onClick={() => switchUnit(unit)}
                aria-pressed={form.tenureUnit === unit}
              >
                {unit === 'years' ? 'Yr' : 'Mo'}
              </button>
            ))}
          </div>
        </InputField>

        <button type="button" className="emi-calculator__reset" onClick={reset}>
          Reset
        </button>
      </form>

      <ResultCard result={result} principal={Number(form.amount)} />
    </div>
  );
}

export default EmiCalculator;
