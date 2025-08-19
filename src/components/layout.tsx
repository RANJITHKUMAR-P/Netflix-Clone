import type { PropsWithChildren } from 'react';
import Header from './header';
import { Outlet } from 'react-router-dom';

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="pt-16">
        {children || <Outlet />}
      </main>
      <footer className="border-t border-gray-800 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Netflix Clone
      </footer>
    </div>
  );
}