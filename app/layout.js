import { getSiteUrl } from '@/lib/site';
import './globals.css';

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ghostly - Real-time Chat App',
    template: '%s | Ghostly',
  },
  description: 'Ghostly is a real-time room-based chat app for instant text, image, file, and code sharing.',
  applicationName: 'Ghostly',
  publisher: 'Ghostly',
  keywords: ['Ghostly', 'chat app', 'real-time chat', 'socket.io chat', 'room chat', 'file sharing'],
  authors: [{ name: 'YeasarArefin', url: 'https://github.com/YeasarArefin' }],
  creator: 'YeasarArefin',
  category: 'technology',
  verification: {
    google: 'Tn1neQL39CwIOeY5k_izCAP-apgG53JRx81IzU2K9HA',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Ghostly',
    description: 'Real-time room chat for text, image, file, and code sharing.',
    url: '/',
    siteName: 'Ghostly',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ghostly',
    description: 'Real-time room chat for text, image, file, and code sharing.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#101826',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}