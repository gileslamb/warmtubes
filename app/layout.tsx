import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Warm Tubes',
  description: 'A small, hand-curated set of videos. No feed, no search — just a calm menu.',
  manifest: '/manifest.webmanifest',
  applicationName: 'Warm Tubes',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Warm Tubes',
  },
  icons: {
    apple: '/icons/apple-touch-icon.png',
    icon: '/icons/icon-192.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#fff7ed',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
