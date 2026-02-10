import type { ReactNode } from 'react';
import './Card.css';

interface CardProps {
  title?: string;
  value?: string | number;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ title, value, children, className = '', onClick }: CardProps) {
  return (
    <div className={`card ${className} ${onClick ? 'card-clickable' : ''}`} onClick={onClick}>
      {title && <h3 className="card-title">{title}</h3>}
      {value !== undefined && <div className="card-value">{value}</div>}
      {children}
    </div>
  );
}
