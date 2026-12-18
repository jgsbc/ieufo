import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { brand } from '../content/site';
import { href, siteOrigin } from '../lib/site-url';
import { organization } from '../lib/seo';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import StoryMotion from '../components/StoryMotion';
import './globals.css';
import './art-direction.css';
import './finishing.css';

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: { default: brand, template: '%s · ' + brand },
  applicationName: brand,
  icons: { icon: href('/favicon.svg') },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <noscript><style>{'.story::after,.demo-controls{display:none!important}.stage{position:static!important}@view-transition{navigation:none}'}</style></noscript>
        <a className="skip" href="#contenu">Aller au contenu</a>
        <SiteHeader />
        <main id="contenu" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <StoryMotion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
