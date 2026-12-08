import { useState } from "react";

export default function ProductImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <span
        className={`${className} image-fallback`}
        role="img"
        aria-label={`${alt} preview unavailable`}
      >
        <span aria-hidden="true">◇</span>
        <small>Preview unavailable</small>
      </span>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
