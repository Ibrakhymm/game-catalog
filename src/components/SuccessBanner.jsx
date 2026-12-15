export function SuccessBanner({ children }) {
  return (
    <div role="status" aria-live="polite" className="success-banner">
      {children}
    </div>
  );
}
