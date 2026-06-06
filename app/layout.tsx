import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NAPAAS — Asset & Client Platform',
  description: 'National Personal Assets Acquisition Scheme — Frontend Demo',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
