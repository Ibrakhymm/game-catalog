export function PageHeader({ children, id, className = "page-header" }) {
  return (
    <header className={className}>
      {typeof children === "function" ? children(id) : children}
    </header>
  );
}

PageHeader.Title = function PageHeaderTitle({ id, children }) {
  return <h1 id={id}>{children}</h1>;
};

PageHeader.Description = function PageHeaderDescription({ children }) {
  return <p>{children}</p>;
};

PageHeader.Actions = function PageHeaderActions({ children }) {
  return <div className="page-header-actions">{children}</div>;
};
