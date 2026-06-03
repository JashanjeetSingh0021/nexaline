export default function SmartImage({ src, alt, className = '', priority = false }) {
  return (
    <img
      className={`smart-img ${className}`}
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
