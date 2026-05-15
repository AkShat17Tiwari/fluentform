import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FluentForm — AI Pronunciation Coach',
  description: 'Master pronunciation with AI-powered real-time feedback, edge inference, and 40+ languages.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
