import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata } from 'next';
import './global.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'React Radial Menu',
  description: 'The ultimate, highly-customizable circular context menu for modern React applications.',
  icons: {
    icon: '/icon.png',
  },
  openGraph: {
    title: 'React Radial Menu',
    description: 'The ultimate, highly-customizable circular context menu for modern React applications.',
    siteName: 'React Radial Menu',
    images: [
      {
        url: '/banner.png',
        width: 1200,
        height: 630,
        alt: 'React Radial Menu Banner',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'React Radial Menu',
    description: 'The ultimate, highly-customizable circular context menu for modern React applications.',
    images: ['/banner.png'],
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
