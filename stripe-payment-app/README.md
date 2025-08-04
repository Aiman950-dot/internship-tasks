# Stripe Payment Integration with React

A complete implementation of Stripe payment processing in a React application with a Node.js backend example.

## Features

- ✅ Secure payment processing with Stripe Elements
- ✅ Beautiful, responsive UI design
- ✅ Test card support for development
- ✅ Payment intent creation and confirmation
- ✅ Error handling and loading states
- ✅ Backend API example with Express.js
- ✅ Webhook support for payment events
- ✅ Customer and subscription management

## Frontend Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Stripe account (free at https://stripe.com)

### Installation

1. **Get your Stripe keys:**
   - Sign up for a Stripe account at https://stripe.com
   - Go to Dashboard → Developers → API keys
   - Copy your Publishable key (starts with `pk_test_`)
   - Copy your Secret key (starts with `sk_test_`)

2. **Configure environment variables:**
   ```bash
   # Update .env file with your actual Stripe keys
   REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_actual_key_here
   REACT_APP_API_URL=http://localhost:3001/api
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

The app will open at http://localhost:3000

## Backend Setup (Optional)

The backend example provides a complete Express.js server for payment processing.

### Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend-example
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   # Copy and update the environment file
   cp .env.example .env
   
   # Edit .env with your actual Stripe secret key
   STRIPE_SECRET_KEY=sk_test_your_actual_secret_key_here
   PORT=3001
   ```

4. **Start the server:**
   ```bash
   npm run dev  # For development with nodemon
   # or
   npm start    # For production
   ```

The server will run at http://localhost:3001

## Usage

### Test Card Numbers

For testing payments, use these test card numbers:

- **Visa:** `4242 4242 4242 4242`
- **Mastercard:** `5555 5555 5555 4444`
- **American Express:** `3782 822463 10005`
- **Declined Card:** `4000 0000 0000 0002`

Use any future expiry date and any 3-digit CVC.

### API Endpoints

The backend provides these endpoints:

- `GET /api/health` - Health check
- `POST /api/create-payment-intent` - Create payment intent
- `POST /api/confirm-payment` - Confirm payment status
- `POST /api/create-customer` - Create Stripe customer
- `POST /api/create-subscription` - Create subscription
- `POST /api/webhook` - Handle Stripe webhooks

## Project Structure

```
stripe-payment-app/
├── src/
│   ├── components/
│   │   ├── CheckoutForm.js          # Main payment form
│   │   ├── CheckoutForm.css         # Payment form styles
│   │   ├── PaymentMethodSelector.js # Payment method selection
│   │   └── PaymentMethodSelector.css
│   ├── utils/
│   │   └── stripe.js                # Stripe initialization
│   ├── App.js                       # Main app component
│   └── App.css                      # Global styles
├── backend-example/
│   ├── server.js                    # Express server
│   ├── package.json                 # Backend dependencies
│   └── .env.example                 # Environment template
├── .env                             # Frontend environment
└── README.md                        # This file
```

## Key Components

### CheckoutForm
The main payment component that handles:
- Card input with Stripe Elements
- Payment processing
- Error handling and success states
- Loading indicators

### Stripe Integration
- Uses `@stripe/react-stripe-js` for React components
- Secure tokenization of payment methods
- PCI-compliant card input handling

## Security Best Practices

1. **Never expose secret keys** in frontend code
2. **Use HTTPS** in production
3. **Validate payments** on the backend
4. **Handle webhooks** for reliable payment processing
5. **Store minimal** payment data

## Production Deployment

### Frontend
1. Update environment variables for production
2. Build the app: `npm run build`
3. Deploy to your hosting provider (Netlify, Vercel, etc.)

### Backend
1. Set up production environment variables
2. Configure webhook endpoints in Stripe Dashboard
3. Deploy to your server (Heroku, AWS, etc.)
4. Set up SSL certificates

## Troubleshooting

### Common Issues

1. **"Stripe has not been properly initialized"**
   - Check that your publishable key is set in `.env`
   - Ensure the key starts with `pk_test_` or `pk_live_`

2. **Payment fails immediately**
   - Verify your backend is running on port 3001
   - Check that the API URL is correct in `.env`

3. **CORS errors**
   - Ensure your backend allows requests from your frontend domain

## Learn More

- [Stripe Documentation](https://stripe.com/docs)
- [Stripe React Documentation](https://stripe.com/docs/stripe-js/react)
- [Payment Intents API](https://stripe.com/docs/payments/payment-intents)
- [Webhooks Guide](https://stripe.com/docs/webhooks)

## License

MIT License - feel free to use this code for your projects!
