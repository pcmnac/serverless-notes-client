import { useState } from 'react';
import { Form } from 'react-bootstrap';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import LoaderButton from './LoaderButton.jsx';
import { useFormFields } from '../libs/hooksLib.js';
import './BillingForm.css';

const CARD_OPTIONS = {
  style: { base: { fontSize: '18px', fontFamily: '"Open Sans", sans-serif' } },
};

export default function BillingForm({ isLoading, onSubmit }) {
  const stripe = useStripe();
  const elements = useElements();
  const [{ name, storage }, handleFieldChange] = useFormFields({
    name: '',
    storage: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCardComplete, setIsCardComplete] = useState(false);

  const busy = isProcessing || isLoading;
  const canSubmit =
    Boolean(stripe) && name !== '' && storage !== '' && isCardComplete;

  async function handleSubmitClick(event) {
    event.preventDefault();
    setIsProcessing(true);
    const { token, error } = await stripe.createToken(
      elements.getElement(CardElement),
      { name },
    );
    setIsProcessing(false);
    onSubmit(Number(storage), { token, error });
  }

  return (
    <form className="BillingForm" onSubmit={handleSubmitClick}>
      <Form.Group controlId="storage" className="mb-3">
        <Form.Label>Storage</Form.Label>
        <Form.Control
          min="1"
          step="1"
          type="number"
          value={storage}
          onChange={handleFieldChange}
          placeholder="Number of notes to store"
        />
      </Form.Group>
      <hr />
      <Form.Group controlId="name" className="mb-3">
        <Form.Label>Cardholder&apos;s name</Form.Label>
        <Form.Control
          type="text"
          value={name}
          onChange={handleFieldChange}
          placeholder="Name on the card"
        />
      </Form.Group>
      <Form.Label>Credit Card Info</Form.Label>
      <CardElement
        className="card-field"
        onChange={(e) => setIsCardComplete(e.complete)}
        options={CARD_OPTIONS}
      />
      <LoaderButton
        type="submit"
        size="lg"
        isLoading={busy}
        disabled={!canSubmit}
      >
        Purchase
      </LoaderButton>
    </form>
  );
}
