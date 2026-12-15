export function LoadingState({ children = "Загрузка..." }) {
  return (
    <div role="status" aria-live="polite" className="state-box">
      {children}
    </div>
  );
}
