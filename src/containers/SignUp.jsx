import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { confirmSignUp, signIn, signUp } from 'aws-amplify/auth';
import { Alert, Form } from 'react-bootstrap';
import LoaderButton from '../components/LoaderButton.jsx';
import { useAppContext } from '../libs/contextLib.js';
import { useFormFields } from '../libs/hooksLib.js';
import { onError } from '../libs/errorLib.js';
import './SignUp.css';

export default function SignUp() {
  const [
    { email, password, confirmPassword, confirmationCode },
    handleFieldChange,
  ] = useFormFields({
    email: '',
    password: '',
    confirmPassword: '',
    confirmationCode: '',
  });
  const navigate = useNavigate();
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [errorMessage, setErrorMessage] = useState();
  const { userHasAuthenticated } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);

  function validateForm() {
    return (
      email.length > 0 && password.length > 0 && password === confirmPassword
    );
  }

  function validateConfirmationForm() {
    return confirmationCode.length > 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoading(true);
    try {
      await signUp({
        username: email,
        password,
        options: { userAttributes: { email } },
      });
      setNeedsConfirmation(true);
    } catch (e) {
      if (e.name === 'UsernameExistsException') {
        setNeedsConfirmation(true);
        setErrorMessage(
          <span>
            Username already exists. Please enter the verification code or try
            to{' '}
            <Alert.Link as={Link} to="/login">
              login
            </Alert.Link>
          </span>,
        );
      } else {
        onError(e);
      }
    }
    setIsLoading(false);
  }

  async function handleConfirmationSubmit(event) {
    event.preventDefault();
    setIsLoading(true);
    try {
      await confirmSignUp({ username: email, confirmationCode });
      await signIn({ username: email, password });
      userHasAuthenticated(true);
      navigate('/');
    } catch (e) {
      onError(e);
      setIsLoading(false);
    }
  }

  function renderConfirmationForm() {
    return (
      <form onSubmit={handleConfirmationSubmit}>
        <Form.Group controlId="confirmationCode" className="mb-3">
          <Form.Label>Confirmation Code</Form.Label>
          <Form.Control
            autoFocus
            type="tel"
            onChange={handleFieldChange}
            value={confirmationCode}
          />
          <Form.Text>Please check your email for the code.</Form.Text>
        </Form.Group>
        <LoaderButton
          type="submit"
          size="lg"
          isLoading={isLoading}
          disabled={!validateConfirmationForm()}
        >
          Verify
        </LoaderButton>
      </form>
    );
  }

  function renderForm() {
    return (
      <form onSubmit={handleSubmit}>
        <Form.Group controlId="email" className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            autoFocus
            type="email"
            value={email}
            onChange={handleFieldChange}
          />
        </Form.Group>
        <Form.Group controlId="password" className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={handleFieldChange}
          />
        </Form.Group>
        <Form.Group controlId="confirmPassword" className="mb-3">
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control
            type="password"
            onChange={handleFieldChange}
            value={confirmPassword}
          />
        </Form.Group>
        <LoaderButton
          type="submit"
          size="lg"
          isLoading={isLoading}
          disabled={!validateForm()}
        >
          Signup
        </LoaderButton>
      </form>
    );
  }

  return (
    <div className="Signup">
      {errorMessage && <Alert variant="warning">{errorMessage}</Alert>}
      {needsConfirmation ? renderConfirmationForm() : renderForm()}
    </div>
  );
}
