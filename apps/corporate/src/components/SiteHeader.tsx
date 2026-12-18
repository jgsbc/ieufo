import { navigation, readerUrl, services } from '../content/site';
import { href } from '../lib/site-url';
import { Visual } from './Visual';
import Lasso from './Lasso';

const menuPlates = [
  ['atelier', 'francs', '5 Francs · Audace Studio'],
  ['edition', 'spread40', 'En tête à tête · n° 40 · RODEOH Éditions'],
  ['annonceurs', 'pierre', 'Éclat de Pierre · Audace Studio'],
  ['digital', 'cafe', 'Une histoire de café · Audace Studio'],
  ['magazines', 'ouest', 'Dans l’Ouest · n° 40 · RODEOH Éditions'],
  ['realisations', 'detail', 'Audrey Thirial · Audace Studio'],
  ['maison', 'aude', 'Aude dans son atelier · Audace Studio'],
] as const;

function NavLinks() {
  return navigation.map(item => <li key={item.href}><a href={href(item.href)}>{item.label}</a></li>);
}

export function Wordmark() {
  return <a className="wordmark" href={href('/')} aria-label="RODEOH Éditions, accueil"><Visual name="logo" sizes="(max-width: 700px) 120px, 162px" inViewport /></a>;
}

export default function SiteHeader() {
  return (
    <header className="masthead" data-site-heading>
      <div className="site-header frame">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Navigation principale"><ul><NavLinks /></ul></nav>
        <a className="header-contact" href={href('/contact/')}>Contact <Lasso /></a>
        <details className="mobile-nav">
          <summary>Menu <span className="menu-mark" aria-hidden="true" /></summary>
          <nav aria-label="Sommaire RODEOH" className="menu-index">
            <div className="menu-grid" data-depth>
              <div>
                <p className="kicker">Nos savoir-faire</p>
                <ul className="menu-services">
                  {Object.entries(services).map(([key, service]) => <li key={service.slug}><a data-preview={key} href={href(service.slug)}>{service.label}</a></li>)}
                </ul>
              </div>
              <div className="menu-secondary">
                <p className="kicker">La maison d’édition</p>
                <ul>
                  <li><a data-preview="magazines" href={href('/magazines/')}>Nos magazines</a></li>
                  <li><a data-preview="realisations" href={href('/realisations/')}>Réalisations</a></li>
                  <li><a data-preview="maison" href={href('/la-maison/')}>La maison</a></li>
                </ul>
                <div className="menu-actions">
                  <a href={href('/contact/')}>Contact</a>
                  <a href={readerUrl}>Lire le média <span aria-hidden="true">↗</span></a>
                </div>
              </div>
              <div className="menu-plates">
                {menuPlates.map(([key, image, caption]) => (
                  <figure className="menu-plate" data-plate={key} key={key}>
                    <div className="menu-image"><Visual name={image} sizes="(max-width: 760px) 58vw, 36vw" /></div>
                    <figcaption>{caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
