import { formatCurrency } from '../../utils/emi.js';
import './ResultCard.css';

function ResultCard({ result, principal }) {
  if (!result) {
    return (
      <section className="result-card result-card--empty" aria-live="polite">
        <p>Enter valid loan details to see your EMI.</p>
      </section>
    );
  }

  const { emi, totalInterest, totalPayment } = result;
  const principalShare = totalPayment > 0 ? (principal / totalPayment) * 100 : 100;

  return (
    <section className="result-card" aria-live="polite">
      <div className="result-card__primary">
        <span className="result-card__label">Monthly EMI</span>
        <span className="result-card__emi">{formatCurrency(emi)}</span>
      </div>

      <div className="result-card__bar" aria-hidden="true">
        <div className="result-card__bar-principal" style={{ width: `${principalShare}%` }} />
      </div>

      <dl className="result-card__breakdown">
        <div className="result-card__row">
          <dt>
            <span className="result-card__dot result-card__dot--principal" />
            Principal amount
          </dt>
          <dd>{formatCurrency(principal)}</dd>
        </div>
        <div className="result-card__row">
          <dt>
            <span className="result-card__dot result-card__dot--interest" />
            Total interest
          </dt>
          <dd>{formatCurrency(totalInterest)}</dd>
        </div>
        <div className="result-card__row result-card__row--total">
          <dt>Total payment</dt>
          <dd>{formatCurrency(totalPayment)}</dd>
        </div>
      </dl>
    </section>
  );
}

export default ResultCard;
