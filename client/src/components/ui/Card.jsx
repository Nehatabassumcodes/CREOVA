export function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`glass-panel rounded-3xl ${
        hover ? 'transition-transform duration-300 hover:-translate-y-1' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
