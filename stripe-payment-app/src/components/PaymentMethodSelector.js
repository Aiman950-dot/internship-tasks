import React, { useState } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import stripePromise from '../utils/stripe';
import CheckoutForm from './CheckoutForm';
import './PaymentMethodSelector.css';

const PaymentMethodSelector = () => {
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [amount, setAmount] = useState(2000);

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', description: 'Pay with your credit or debit card' },
    { id: 'apple_pay', name: 'Apple Pay', description: 'Quick payment with Apple Pay' },
    { id: 'google_pay', name: 'Google Pay', description: 'Pay with Google Pay' },
  ];

  const handleAmountChange = (e) => {
    const value = parseInt(e.target.value * 100); // Convert to cents
    setAmount(value || 0);
  };

  return (
    <div className="payment-method-selector">
      <div className="amount-selector">
        <label htmlFor="amount">Amount (USD):</label>
        <input
          type="number"
          id="amount"
          min="0.50"
          step="0.01"
          value={amount / 100}
          onChange={handleAmountChange}
          placeholder="20.00"
        />
      </div>

      <div className="payment-methods">
        <h3>Select Payment Method</h3>
        {paymentMethods.map((method) => (
          <div key={method.id} className="method-option">
            <input
              type="radio"
              id={method.id}
              name="paymentMethod"
              value={method.id}
              checked={selectedMethod === method.id}
              onChange={(e) => setSelectedMethod(e.target.value)}
            />
            <label htmlFor={method.id}>
              <div className="method-info">
                <strong>{method.name}</strong>
                <span>{method.description}</span>
              </div>
            </label>
          </div>
        ))}
      </div>

      <div className="payment-form-container">
        <Elements stripe={stripePromise}>
          <CheckoutForm amount={amount} currency="usd" />
        </Elements>
      </div>
    </div>
  );
};

export default PaymentMethodSelector;