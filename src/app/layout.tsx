import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'HeirHarmony', description: 'Decision platform that settles inherited property disputes by modeling rent-vs-sell financial scenarios and matching co-' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head /><body className="bg-slate-950 text-slate-50 antialiased">{children}</body></html>);
}
