import type {Metadata} from 'next';
import {Geist, Geist_Mono} from 'next/font/google';
import './globals.css';
import {SiteHeader} from '../components/SiteHeader';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Kirjoituskonekauppa Pärnänen & Pojat',
  description: 'Typewriter shop demo site powered by Strapi.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-100 text-zinc-950">
        <SiteHeader />
        {children}
        <footer className="mt-auto border-t border-black bg-zinc-300">
          <div className="mx-auto w-full max-w-5xl px-6 py-4 text-sm text-black">
            Footer / Yhteystiedot
          </div>
        </footer>
      </body>
    </html>
  );
}
