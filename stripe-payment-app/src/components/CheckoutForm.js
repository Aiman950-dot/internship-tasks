import React, { useState } from 'react';
import {
  useStripe,
  useElements,
  CardElement,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement
} from '@stripe/react-stripe-js';
import axios from 'axios';
import './CheckoutForm.css';

const CheckoutForm = ({ amount = 2000, currency = 'usd' }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      // Create payment intent on your backend
      const { data } = await axios.post(`${process.env.REACT_APP_API_URL}/create-payment-intent`, {
        amount,
        currency,
      });

      const { client_secret } = data;

      // Confirm payment with Stripe
      const { error, paymentIntent } = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: 'Customer Name', // You can make this dynamic
          },
        },
      });

      if (error) {
        setMessage(`Payment failed: ${error.message}`);
      } else if (paymentIntent.status === 'succeeded') {
        setMessage('Payment succeeded!');
        setPaymentSuccess(true);
      }
    } catch (error) {
      setMessage(`Error: ${error.response?.data?.message || error.message}`);
    }

    setIsLoading(false);
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  return (
    <div className="checkout-form">
      <form onSubmit={handleSubmit}>
        <div className="form-header">
          <h2>Secure Payment</h2>
          <p>Amount: ${(amount / 100).toFixed(2)}</p>
        </div>

        <div className="card-element-container">
          <label htmlFor="card-element">
            Credit or debit card
          </label>
          <CardElement
            id="card-element"
            options={cardElementOptions}
          />
        </div>

        <button
          type="submit"
          disabled={!stripe || isLoading}
          className={`pay-button ${isLoading ? 'loading' : ''}`}
        >
          {isLoading ? 'Processing...' : `Pay $${(amount / 100).toFixed(2)}`}
        </button>

        {message && (
          <div className={`message ${paymentSuccess ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
};

export default CheckoutForm;