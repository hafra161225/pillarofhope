import { Link } from 'react-router-dom';

type Props = {
  children: string;
  to?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
};

export function PrimaryButton({ children, to, type = 'button', onClick, disabled = false }: Props) {
  if (to) {
    return (
      <Link to={to} className="btn-primary">
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className="btn-primary" onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
