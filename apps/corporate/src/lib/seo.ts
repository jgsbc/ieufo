import type { Metadata } from 'next';
import { brand, pages, publisher } from '../content/site';
import { absolute } from './site-url';

export type PageInfo = { path: string; title: string; description: string };
const organizationId = absolute('/') + '#organisation';
const serviceShare: Partial<Record<string, { file: string; alt: string }>> = {
  '/edition-sur-mesure/': { file: 'partage-edition-1200.webp', alt: 'RODEOH Éditions · Magazines sur mesure' },
  '/medias-et-visibilite/': { file: 'partage-annonceurs-1200.webp', alt: 'RODEOH Éditions · Publicité locale et publireportage' },
  '/communication/': { file: 'partage-digital-1200.webp', alt: 'RODEOH Éditions · Des contenus pour vos réseaux' },
};

export function metadata(page: PageInfo, { canonical = true } = {}): Metadata {
  const share = serviceShare[page.path] ?? {
    file: 'partage-1200.webp', alt: 'Audrey Thirial devant une fresque, numéro 39 dans l’Ouest',
  };
  return {
    title: page.title,
    description: page.description,
    robots: { index: false, follow: false },
    alternates: canonical ? { canonical: absolute(page.path) } : undefined,
    openGraph: {
      type: 'website',
      siteName: brand,
      locale: 'fr_FR',
      url: absolute(page.path),
      title: page.title + ' · ' + brand,
      description: page.description,
      images: [{ url: absolute('/magazine/' + share.file), width: 1200, height: 630, alt: share.alt }],
    },
  };
}

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': organizationId,
  name: brand,
  legalName: publisher.legalName,
  identifier: { '@type': 'PropertyValue', propertyID: 'SIREN', value: publisher.siren },
  address: { '@type': 'PostalAddress', addressLocality: publisher.city, addressCountry: 'FR' },
  sameAs: [publisher.registry],
  url: absolute('/'),
  description: pages.home.description,
};

export function breadcrumbs(label: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: absolute('/') },
      { '@type': 'ListItem', position: 2, name: label, item: absolute(path) },
    ],
  };
}

export function serviceData(service: { slug: string; h1: string; description: string; area?: readonly string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': absolute(service.slug) + '#service',
    url: absolute(service.slug),
    name: service.h1,
    description: service.description,
    provider: { '@id': organizationId },
    ...(service.area ? { areaServed: service.area.map(name => ({ '@type': 'Place', name })) } : {}),
  };
}
