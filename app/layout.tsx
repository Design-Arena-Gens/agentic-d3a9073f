import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'ShoutOuts - Personalized Video Messages',
  description: 'Book personalized video messages from your favorite creators',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <a href="/" className="brand">ShoutOuts</a>
            <nav className="nav">
              <a href="/search">Search</a>
              <a href="/creators">Creators</a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <span>? {new Date().getFullYear()} ShoutOuts</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

