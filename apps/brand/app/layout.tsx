import type { Metadata, Viewport } from 'next';
import { brand } from '@broadsage/tokens/brand';
import { THEME_STORAGE_KEY } from '@broadsage/ui/theme';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import BrandBackdrop from '@/components/layout/BrandBackdrop';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: brand.crimson,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://brand.broadsage.com'),
  title: 'Broadsage Brand Identity & System Guidelines',
  description:
    'Official design manual, master vector brand assets, design tokens, and guidelines for Broadsage — Broad Vision, Sage Guidance, Open to Everyone.',
  icons: {
    icon: '/logos/vector/broadsage_favicon.svg',
    apple: '/logos/png/broadsage_app_icon.png',
  },
  openGraph: {
    type: 'website',
    url: 'https://brand.broadsage.com',
    title: 'Broadsage Brand Identity & System Guidelines',
    description:
      'Official design manual, master vector brand assets, design tokens, and guidelines for Broadsage — Broad Vision, Sage Guidance, Open to Everyone.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Broadsage Brand Identity & System Guidelines',
    description:
      'Official design manual, master vector brand assets, design tokens, and guidelines for Broadsage — Broad Vision, Sage Guidance, Open to Everyone.',
    images: ['/og-image.png'],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('${THEME_STORAGE_KEY}');
    var theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`light ${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <BrandBackdrop />
        {children}
      </body>
    </html>
  );
}
