import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import stripePromise from './utils/stripe';
import CheckoutForm from './components/CheckoutForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Stripe Payment Integration</h1>
        <p>Secure payment processing with React and Stripe</p>
      </header>
      
      <main>
        <Elements stripe={stripePromise}>
          <CheckoutForm amount={2000} currency="usd" />
        </Elements>
        
        <div className="payment-info">
          <h3>Test Card Numbers</h3>
          <div className="test-cards">
            <div className="card-info">
              <strong>Visa:</strong> 4242 4242 4242 4242
            </div>
            <div className="card-info">
              <strong>Mastercard:</strong> 5555 5555 5555 4444
            </div>
            <div className="card-info">
              <strong>American Express:</strong> 3782 822463 10005
            </div>
            <div className="card-info">
              <strong>Any future date for expiry, any 3-digit CVC</strong>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
