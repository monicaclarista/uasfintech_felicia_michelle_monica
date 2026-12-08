import { useState } from 'react';

interface BackgroundBackdropProps {
  src: string;
  alt: string;
  scrimClassName: string;
}

export function BackgroundBackdrop({
  src,
  alt,
  scrimClassName,
}: BackgroundBackdropProps) {
  const [failed, setFailed] = useState(false);

  return (
    <>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-light-surface-container-low via-light-surface to-light-surface-container"
        />
      )}
      <div aria-hidden="true" className={`absolute inset-0 ${scrimClassName}`} />
    </>
  );
}
