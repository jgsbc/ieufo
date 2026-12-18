import { navigation, readerUrl } from '../content/site';
import { href } from '../lib/site-url';
import { Wordmark } from './SiteHeader';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="frame">
        <div className="footer-grid">
          <div><Wordmark /><p>Maison d’édition et création de magazines sur mesure.</p></div>
          <nav aria-label="Liens de pied de page"><ul>
            {navigation.map(item => <li key={item.href}><a href={href(item.href)}>{item.label}</a></li>)}
            <li><a href={href('/realisations/')}>Réalisations</a></li>
          </ul></nav>
          <div className="footer-links">
            <a href={href('/contact/')}>Parlons de votre projet</a>
            <a href={readerUrl}>Lire le magazine <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="footer-floor">
          <span>RODEOH Éditions</span>
          <a href={href('/mentions-legales/')}>Mentions légales</a>
          <a href={href('/confidentialite/')}>Confidentialité</a>
        </div>
      </div>
    </footer>
  );
}
