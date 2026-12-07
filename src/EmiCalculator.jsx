import React, { useState } from 'react';
import { calculateEmi, validate } from './emi.js';
import './styles.css'; // plain CSS file, applied through className below

// A component is a function that returns JSX (HTML-like markup).
export default function EmiCalculator() {
  // STATE: values React remembers between renders.
  // Each call gives [currentValue, setterFunction]. Inputs always give strings.
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');
  const [unit, setUnit] = useState('years');

  // DERIVED VALUES: recalculated on every render, never stored in state.
  const errors = validate({ amount, rate, tenure, unit });
  const isValid = Object.keys(errors).length === 0;
  const months = Number(tenure) * (unit === 'years' ? 12 : 1);
  const result = isValid ? calculateEmi(Number(amount), Number(rate), months) : null;

  const money = n => n.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

  // JSX: {} runs JavaScript. className = class, onChange = event handler.
  // className={errors.amount ? 'invalid' : ''} = conditional class: red border only on error.
  // Typing -> onChange -> setter -> React re-runs this function -> screen updates.
  return (
    <div className="calculator">
      <h1>Loan EMI Calculator</h1>
      <p className="hint">Estimate your monthly repayment.</p>

      <label>
        Loan amount (₹)
        <input type="number" className={errors.amount ? 'invalid' : ''} value={amount} onChange={e => setAmount(e.target.value)} />
      </label>
      {errors.amount && <p className="error">{errors.amount}</p>}

      <label>
        Annual interest rate (%)
        <input type="number" className={errors.rate ? 'invalid' : ''} value={rate} onChange={e => setRate(e.target.value)} />
      </label>
      {errors.rate && <p className="error">{errors.rate}</p>}

      <label>
        Tenure
        <div className="row">
          <input type="number" className={errors.tenure ? 'invalid' : ''} value={tenure} onChange={e => setTenure(e.target.value)} />
          <select value={unit} onChange={e => setUnit(e.target.value)}>
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
      </label>
      {errors.tenure && <p className="error">{errors.tenure}</p>}

      {/* Show the result box only when inputs are valid */}
      {result && (
        <div className="result">
          <p className="label">Monthly EMI</p>
          <p className="emi">{money(result.emi)}</p>
          <div className="line"><span>Total interest</span><strong>{money(result.totalInterest)}</strong></div>
          <div className="line"><span>Total payment</span><strong>{money(result.totalPayment)}</strong></div>
        </div>
      )}
    </div>
  );
}
