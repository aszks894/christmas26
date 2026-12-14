import { useState } from "react";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholderLabel: string;
  placeholderClassName?: string;
  eager?: boolean;
  onFail?: () => void;
}

/** Image that swaps to a dashed placeholder box when the asset is missing. */
export default function SmartImage({
  src,
  alt,
  className = "",
  placeholderLabel,
  placeholderClassName = "",
  eager = false,
  onFail,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center border border-dashed border-silver/60 bg-card p-6 text-center text-sm text-muted ${placeholderClassName} ${className}`}
      >
        {placeholderLabel}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onError={() => {
        setFailed(true);
        onFail?.();
      }}
      className={className}
    />
  );
}
