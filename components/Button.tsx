import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white' | 'ghost' | 'whatsapp' | 'instagram';
  children: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  fullWidth = false,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold tracking-widest uppercase transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 whitespace-nowrap";

  const variants = {
    primary: "bg-accent text-white hover:bg-accent-hover shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:ring-accent",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary bg-transparent",
    white: "bg-white text-primary hover:bg-gray-50 border border-gray-100 shadow-md hover:shadow-lg focus:ring-gray-200",
    ghost: "text-primary hover:bg-primary/5 focus:ring-primary/20",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#20ba5a] shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:ring-[#25D366]",
    instagram: "bg-[#E1306C] text-white hover:bg-[#c12a5b] shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:ring-[#E1306C]"
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};