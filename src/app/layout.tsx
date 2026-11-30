import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'For Aachu — A Lifetime Question',
  description:
    "An interactive romantic love-letter storybook handcrafted for Aachu, from 'Yhan bhi AI' to forever.",
  openGraph: {
    title: 'For Aachu — A Lifetime Question',
    description:
      "An interactive romantic love-letter storybook handcrafted for Aachu, from 'Yhan bhi AI' to forever.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'For Aachu — A Lifetime Question',
    description:
      "An interactive romantic love-letter storybook handcrafted for Aachu, from 'Yhan bhi AI' to forever.",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#fdf7f8',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-[#fdf7f8] text-[#2d1b22] selection:bg-rose-200/70 selection:text-rose-950 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
