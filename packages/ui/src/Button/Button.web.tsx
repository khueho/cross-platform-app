import React from 'react';
import { ButtonProps } from './Button';
import './Button.web.css';

export const Button: React.FC<ButtonProps> = ({ title, onPress, disabled }) => {
  return (
    <button
      className={`ui-button ${disabled ? 'disabled' : ''}`}
      onClick={onPress}
      disabled={disabled}
    >
      {title}
    </button>
  );
};
