import { DM_Sans, Cormorant_Garamond } from 'next/font/google';
import '../index.css';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' });
const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif' 
});

export const metadata = {
  title: 'ZYOVEL Perfumes',
  description: 'ZYOVEL Perfumes E-commerce',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased bg-warm-white text-charcoal">
        {children}
      </body>
    </html>
  );
}
