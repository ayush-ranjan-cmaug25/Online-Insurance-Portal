import React from 'react';

const Logo = ({ size = 32, color = "#D4AF37" }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">

      <path 
        d="M20 2L36 10V20C36 29.5 29.5 36.5 20 38C10.5 36.5 4 29.5 4 20V10L20 2Z" 
        stroke={color} 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      

      <path 
        d="M20 12C16.6863 12 14 14.6863 14 18C14 21.3137 16.6863 24 20 24C23.3137 24 26 21.3137 26 18C26 14.6863 23.3137 12 20 12Z" 
        stroke={color} 
        strokeWidth="2"
      />
      <path 
        d="M24 22L28 26" 
        stroke={color} 
        strokeWidth="2.5" 
        strokeLinecap="round"
      />
      

      <circle cx="28" cy="12" r="2" fill={color} />
    </svg>
  );
};

export default Logo;
