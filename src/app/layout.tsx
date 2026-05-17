import type { Metadata } from 'next';
import '@/styles/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getSetting } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Pranav Clicks - Wedding Videography',
  description: 'Professional wedding videography services capturing your love stories. Pre-wedding, wedding, and reception films.',
  keywords: 'wedding videography, pre-wedding shoot, wedding films, reception videos, destination wedding, nanded',
  openGraph: {
    title: 'Pranav Clicks - Wedding Videography',
    description: 'Professional wedding videography services capturing your love stories.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Get site settings
  const logoUrl = getSetting('logo_url') || '/assets/logo.png';
  const phone = getSetting('phone');
  const email = getSetting('email');
  const address = getSetting('address');
  const instagram = getSetting('instagram');
  const facebook = getSetting('facebook');
  const youtube = getSetting('youtube');
  const whatsapp = getSetting('whatsapp');

  return (
    <html lang="en">
      <body>
        <Header logoUrl={logoUrl} />
        <main>{children}</main>
        <Footer
          phone={phone || undefined}
          email={email || undefined}
          address={address || undefined}
          instagram={instagram || undefined}
          facebook={facebook || undefined}
          youtube={youtube || undefined}
          whatsapp={whatsapp || undefined}
        />
      </body>
    </html>
  );
}