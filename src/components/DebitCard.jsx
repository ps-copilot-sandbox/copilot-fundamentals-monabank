import { Nfc, Snowflake } from 'lucide-react';
import Mascot from './Mascot.jsx';

function maskNumber(number) {
  return `•••• •••• •••• ${number.slice(-4)}`;
}

export default function DebitCard({ card, revealed = false, frozen = false }) {
  return (
    <div className={`debit-card ${frozen ? 'debit-card--frozen' : ''}`}>
      <svg className="debit-card__waves" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M-20 ${190 - i * 14} C 90 ${120 - i * 18}, 220 ${260 - i * 10}, 420 ${110 - i * 16}`}
            fill="none"
            stroke="url(#card-wave)"
            strokeWidth="1"
          />
        ))}
        <defs>
          <linearGradient id="card-wave" x1="0" x2="1">
            <stop offset="0" stopColor="#6ee7b7" stopOpacity="0" />
            <stop offset="0.5" stopColor="#6ee7b7" stopOpacity="0.45" />
            <stop offset="1" stopColor="#6ee7b7" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="debit-card__top">
        <span className="debit-card__brand">
          <span className="debit-card__logo">
            <Mascot pose="classic" alt="" />
          </span>
          Mona Bank
        </span>
        <Nfc size={22} strokeWidth={1.6} aria-label="Contactless" />
      </div>

      <div className="debit-card__chip" aria-hidden="true" />

      <p className="debit-card__number numeric" aria-label={revealed ? `Card number ${card.number}` : `Card ending in ${card.number.slice(-4)}`}>
        {revealed ? card.number : maskNumber(card.number)}
      </p>

      <div className="debit-card__bottom">
        <div>
          <span className="debit-card__label">Card holder</span>
          <span className="debit-card__value">{card.holderName}</span>
        </div>
        <div>
          <span className="debit-card__label">Expires</span>
          <span className="debit-card__value numeric">{card.expires}</span>
        </div>
        <span className="debit-card__network">{card.network}</span>
      </div>

      {frozen && (
        <div className="debit-card__frost" role="status">
          <Snowflake size={26} aria-hidden="true" />
          <span>Card frozen</span>
        </div>
      )}
    </div>
  );
}
