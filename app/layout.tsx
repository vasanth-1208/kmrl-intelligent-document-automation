import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'KMRL Intelligent Document Automation', description: 'AI-powered document processing' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
