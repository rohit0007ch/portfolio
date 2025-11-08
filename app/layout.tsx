import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Rohit - iOS Developer | Swift & UIKit Portfolio',
  description: 'Rohit is an enthusiastic iOS Developer passionate about crafting seamless and visually appealing apps using Swift, UIKit, SwiftUI, and Flutter. View my projects and experience.',
  keywords: ['iOS Developer', 'Swift', 'UIKit', 'SwiftUI', 'Flutter', 'Mobile App Developer', 'Rohit', 'Portfolio'],
  authors: [{ name: 'Rohit' }],
  openGraph: {
    title: 'Rohit - iOS Developer',
    description: 'Building beautiful iOS experiences with Swift & UIKit',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/rohit.JPG" />
      </head>
      <body className={inter.className}>
        <div className="relative">{children}</div>
      </body>
    </html>
  );
}
