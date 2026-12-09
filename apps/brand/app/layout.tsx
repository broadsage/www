import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/global.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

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
    var saved = localStorage.getItem('broadsage_theme');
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
        <meta name="theme-color" content="#E11D48" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[#E11D48]/30 selection:text-white min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
