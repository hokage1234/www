import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  children: React.ReactNode;
  className?: string;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  as = 'button',
  href,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:-translate-y-0.5 shadow-sm";
  
  const variants = {
    primary: "bg-olimpia-blue text-white hover:bg-olimpia-dark hover:shadow-lg",
    secondary: "bg-slate-800 text-white hover:bg-slate-900",
    outline: "border-2 border-olimpia-blue text-olimpia-blue hover:bg-olimpia-blue hover:text-white",
    white: "bg-white text-olimpia-blue hover:bg-gray-100 shadow-md",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (as === 'a' && href) {
    return (
      <a href={href} className={combinedClasses} {...(props as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;