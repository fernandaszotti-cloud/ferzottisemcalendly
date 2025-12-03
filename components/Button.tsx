import React from 'react';
import { CALENDLY_URL } from '../constants';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  variant?: 'primary' | 'outline' | 'white';
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
  icon?: boolean;
  onClick?: () => void;
  href?: string; // Added href prop
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  fullWidth = false,
  icon = false,
  onClick,
  href
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 text-base font-medium transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
  
  // Updated variant colors
  const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-600 focus:ring-brand-500 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",
    outline: "border-2 border-brand-500 text-brand-600 hover:bg-brand-50 focus:ring-brand-500",
    white: "bg-white text-brand-800 hover:bg-brand-50 focus:ring-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5",
  };

  const widthClass = fullWidth ? "w-full" : "";

  const content = (
    <>
      {children}
      {icon && <ArrowRight className="ml-2 w-5 h-5" />}
    </>
  );

  if (onClick) {
    return (
      <button 
        onClick={onClick}
        className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      >
        {content}
      </button>
    )
  }

  return (
    <a 
      href={href || CALENDLY_URL}
      target={href && href.startsWith('#') ? "_self" : "_blank"}
      rel={href && href.startsWith('#') ? "" : "noopener noreferrer"}
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
    >
      {content}
    </a>
  );
};

export default Button;