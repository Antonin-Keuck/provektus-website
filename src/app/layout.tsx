import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: {
    default: 'Provektus - Partenaire produit & IT des PME/startups',
    template: '%s | Provektus',
  },
  description:
    "Nous accompagnons PME & startups de l'idée au déploiement : audit, conception, développement web/mobile, design et identité — pour des systèmes plus efficaces, plus vite.",
  keywords: [
    'développement web',
    'développement mobile',
    'UI/UX design',
    'chef de projet',
    'PME',
    'startup',
    'automatisation',
    'optimisation',
  ],
  authors: [{ name: 'Provektus' }],
  creator: 'Provektus',
  publisher: 'Provektus',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://provektus.fr'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://provektus.fr',
    title: 'Provektus - Partenaire produit & IT des PME/startups',
    description:
      "Nous accompagnons PME & startups de l'idée au déploiement : audit, conception, développement web/mobile, design et identité — pour des systèmes plus efficaces, plus vite.",
    siteName: 'Provektus',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Provektus - Partenaire produit & IT des PME/startups',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Provektus - Partenaire produit & IT des PME/startups',
    description:
      "Nous accompagnons PME & startups de l'idée au déploiement : audit, conception, développement web/mobile, design et identité — pour des systèmes plus efficaces, plus vite.",
    images: ['/images/og-image.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="pt-16 lg:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
