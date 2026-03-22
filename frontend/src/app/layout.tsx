import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Deepfake Detector',
  description: 'Detect deepfakes in images and videos',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
