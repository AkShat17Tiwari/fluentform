import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FluentForm Admin',
  description: 'Administration dashboard for FluentForm platform',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
