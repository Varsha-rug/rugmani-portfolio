import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout({ children }) {
  return (
    <div className="app-shell">
      <div className="ambient-backdrop" aria-hidden="true" />
      <div className="ambient-grid" aria-hidden="true" />
      <Navbar />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
}
