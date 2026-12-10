import './globals.css';

export const metadata = {
  title: 'Aladin Kebab - Katalog Produk',
  description: 'Katalog produk UMKM Aladin Kebab',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
