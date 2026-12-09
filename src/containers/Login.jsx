import { useState } from 'react';
import { signIn } from 'aws-amplify/auth';
import { Form } from 'react-bootstrap';
import { useAppContext } from '../libs/contextLib.js';
import { onError } from '../libs/errorLib.js';
import { useFormFields } from '../libs/hooksLib.js';
import LoaderButton from '../components/LoaderButton.jsx';
import './Login.css';

export default function Login() {
  const [{ email, password }, handleFieldChange] = useFormFields({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const { userHasAuthenticated } = useAppContext();

  function validateForm() {
    return email.length > 0 && password.length > 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoading(true);
    try {
      await signIn({ username: email, password });
      userHasAuthenticated(true);
    } catch (e) {
      onError(e);
      setIsLoading(false);
    }
  }

  return (
    <div className="Login">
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
        <LoaderButton
          type="submit"
          size="lg"
          isLoading={isLoading}
          disabled={!validateForm()}
        >
          Login
        </LoaderButton>
      </form>
    </div>
  );
}
