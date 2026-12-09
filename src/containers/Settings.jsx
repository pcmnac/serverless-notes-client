import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import BillingForm from '../components/BillingForm.jsx';
import { billUser } from '../libs/api.js';
import { onError } from '../libs/errorLib.js';
import { getConfig } from '../config.js';
import './Settings.css';

let stripePromise;
const getStripe = () =>
  (stripePromise ??= loadStripe(getConfig().stripePublishableKey));

export default function Settings() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  async function handleFormSubmit(storage, { token, error }) {
    if (error) {
      onError(error);
      return;
    }
    setIsLoading(true);
    try {
      await billUser({ storage, source: token.id });
      alert('Your card has been charged successfully!');
      navigate('/');
    } catch (e) {
      onError(e);
      setIsLoading(false);
    }
  }

  return (
    <div className="Settings">
      <Elements stripe={getStripe()}>
        <BillingForm isLoading={isLoading} onSubmit={handleFormSubmit} />
      </Elements>
    </div>
  );
}
