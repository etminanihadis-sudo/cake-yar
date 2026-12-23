import { useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface CakeImageProps {
  src: string;
  alt: string;
  fallbackTone?: string;
  className?: string;
}

export function CakeImage({
  src,
  alt,
  fallbackTone = 'from-[#F6DCE2] to-[#E5B3BE]',
  className = '',
}: CakeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${fallbackTone} p-6 text-center text-[#3B2322] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-[#6E473B] shadow-sm">
          <CakeSlice className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="mt-3 text-sm font-semibold text-[#3B2322]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
