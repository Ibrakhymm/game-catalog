export function EmptyState({ children, action }) {
  return (
    <div className="state-box">
      {children}
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
}
