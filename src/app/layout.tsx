import type { Metadata } from 'next';
import './globals.css';
import AuthProvider from './AuthProvider';

export const metadata: Metadata = {
  title: 'English Speaking Practice Platform',
  description:
    'AI-powered English conversation practice for Vietnamese students',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
