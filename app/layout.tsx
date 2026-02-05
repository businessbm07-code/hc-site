import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Haramain Central | Central Jurisdiction',
  description: 'Cinematic jurisdiction portal for Haramain Central in Makkah Al-Mukarramah.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
