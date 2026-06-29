import './globals.css';

export const metadata = {
  title: 'Futura Casa | App',
  description: 'Protótipo de plataforma Futura Casa para lote, casa, simulação, obra, marketplace e gestão territorial.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/futura-casa-icon.svg',
    apple: '/futura-casa-icon.svg'
  }
};

export const viewport = {
  themeColor: '#101114',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
