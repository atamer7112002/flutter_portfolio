import type { Metadata } from 'next';
import { profile } from '../data/site';
import './globals.css';

const title = `${profile.name} | ${profile.role}`;
const description = 'Flutter developer building and shipping Android and iOS apps across travel and B2B commerce.';

export const metadata: Metadata = {
  metadataBase: new URL(profile.portfolio),
  title,
  description,
  alternates: { canonical: profile.portfolio },
  openGraph: {
    title,
    description,
    url: profile.portfolio,
    siteName: profile.name,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    url: profile.portfolio,
    sameAs: [profile.github, profile.linkedin],
  };

  return <html lang="en" suppressHydrationWarning><body suppressHydrationWarning>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} /></body></html>;
}
