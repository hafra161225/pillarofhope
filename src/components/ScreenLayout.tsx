import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';
import './ScreenLayout.css';

type Props = {
  children: ReactNode;
};

export function ScreenLayout({ children }: Props) {
  return (
    <div className="page">
      <Header />
      <main className="page-main">{children}</main>
      <Footer />
    </div>
  );
}
