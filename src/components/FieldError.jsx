export function FieldError({ id, children }) {
  if (!children) return null;

  return (
    <span id={id} role="alert" className="field-error">
      {children}
    </span>
  );
}
