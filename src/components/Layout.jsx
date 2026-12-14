import { Navbar } from "./Navbar";

export function Layout({ children }) {
  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Перейти к основному содержимому
      </a>
      <Navbar />
      <main id="main-content" className="main-content">
        {children}
      </main>
      <footer className="site-footer">
        <p>GameVault — каталог видеоигр</p>
      </footer>
    </div>
  );
}