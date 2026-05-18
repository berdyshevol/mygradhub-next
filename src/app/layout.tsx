import type { Metadata, Viewport } from 'next';
import { Newsreader } from 'next/font/google';
import './globals.css';
import { ReactQueryProvider } from '@/components/ui/react-query-provider';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MyGradHub — Celebrate the grad in your life',
  description:
    "One warm little corner of the internet for your graduate's photos, memories, and everything you need to plan the party.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'https://mygradhub.com'),
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={newsreader.variable}>
      <body>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}
