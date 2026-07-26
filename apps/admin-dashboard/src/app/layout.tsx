import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FoodOS Enterprise Admin Dashboard',
  description: 'Multi-tenant food court and vendor management platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
