import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MindCare — Professional Online Counseling & Therapy',
  description: 'Private, licensed therapy in Alberta. Online and in-person counseling for anxiety, trauma, relationships, and life transitions. Book a secure session today.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.className}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
