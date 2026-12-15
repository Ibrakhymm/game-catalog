export function ErrorState({ children }) {
  return (
    <div role="alert" className="state-box state-error">
      {children}
    </div>
  );
}
