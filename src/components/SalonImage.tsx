import { useState } from 'react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SalonImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
  loading = 'lazy',
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5EEE8] via-[#E9DCD1] to-[#D8BFAE] text-[#49362F] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#C6A46A]"
        >
          <path
            d="M18 3L21.8 14.2L33 18L21.8 21.8L18 33L14.2 21.8L3 18L14.2 14.2L18 3Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-serif text-base tracking-wide text-[#49362F]">
          {fallbackTitle || 'Lumière Beauty Studio'}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E9DCD1] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out ${className}`}
      />
    </div>
  );
}
