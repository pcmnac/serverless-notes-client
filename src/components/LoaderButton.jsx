import { Button } from 'react-bootstrap';
import { FiRefreshCcw } from 'react-icons/fi';
import './LoaderButton.css';

export default function LoaderButton({
  isLoading = false,
  className = '',
  disabled = false,
  children,
  ...props
}) {
  return (
    <Button
      className={`LoaderButton w-100 mb-2 ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <FiRefreshCcw className="spinning" />}
      {children}
    </Button>
  );
}
