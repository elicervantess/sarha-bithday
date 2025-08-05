import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '¡Feliz Cumpleaños Sarha! 🎂',
  description: 'Una página especial para celebrar el cumpleaños de la mamá más querida',
  keywords: ['cumpleaños', 'celebración', 'familia', 'amor'],
  authors: [{ name: 'Tu familia que te ama' }],
  openGraph: {
    title: '¡Feliz Cumpleaños Sarha! 🎂',
    description: 'Una celebración especial para la mamá más maravillosa',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>
        <div className="relative">
          {children}
        </div>
      </body>
    </html>
  );
}
