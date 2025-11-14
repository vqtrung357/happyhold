import React, { useState } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackText: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({ src, alt, fallbackText, className, ...props }) => {
  const [error, setError] = useState(false);

  const handleError = () => {
    setError(true);
  };

  if (error || !src) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-orange-500/20 to-black text-orange-300 text-sm ${className}`}>
        {fallbackText}
      </div>
    );
  }

  return <img src={src} alt={alt} onError={handleError} className={className} {...props} />;
};