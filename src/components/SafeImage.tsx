import { useState } from 'react';
import { Flame } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  accentHex?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  accentHex = '#c9a255',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  // As referências já apontam para .webp; enquanto o workflow de
  // conversão não gera os arquivos, cai para o .jpg equivalente.
  const [currentSrc, setCurrentSrc] = useState(src);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14121a] via-[#0c0b10] to-[#060508] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flame className="mb-3 h-7 w-7 opacity-60" style={{ color: accentHex }} />
        <p className="font-display text-sm tracking-[0.18em] text-[#e8e1d5] uppercase">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (currentSrc.endsWith('.webp')) {
          setCurrentSrc(currentSrc.replace(/\.webp$/, '.jpg'));
        } else {
          setFailed(true);
        }
      }}
      className={className}
    />
  );
}
