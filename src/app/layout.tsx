
import type {Metadata} from 'next';
import './globals.css';
import { NavigationBar } from '@/components/navigation-bar';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'TrenGlobal Insight | Global News & Perspective',
  description: 'Stay ahead with TrenGlobal Insight - your source for professional, global news and deep perspectives.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <NavigationBar />
        <main className="flex-1">
          {children}
        </main>
        <footer className="bg-white border-t py-12 px-6 mt-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-xl font-headline font-bold text-primary mb-4">TrenGlobal Insight</h2>
              <p className="text-muted-foreground max-w-sm">
                Providing sophisticated, professional news coverage and expert insights on global trends across technology, business, and world affairs.
              </p>
            </div>
            <div>
              <h3 className="font-headline font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="/news" className="hover:text-primary transition-colors">News</a></li>
                <li><a href="/about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-headline font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>contact@trenglobal.insight</li>
                <li>Jakarta, Indonesia</li>
                <li>+62 21 555 0123</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} TrenGlobal Insight. All rights reserved.
          </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}
