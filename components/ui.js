export function Photo({ src, label, className = "" }) {
  return src
    ? <img className={`photo ${className}`} src={src} alt={label} loading="lazy" />
    : <div className={`photo blank ${className}`} role="img" aria-label={label}><span>{label} (photo coming)</span></div>;
}
export function Title({ children, text }) {
  return <header className="title"><h1>{children}</h1><p>{text}</p></header>;
}
