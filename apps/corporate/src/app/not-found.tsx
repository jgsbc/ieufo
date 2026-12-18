import { href } from '../lib/site-url';
import { pages } from '../content/site';
import { metadata as pageMetadata } from '../lib/seo';

export const metadata = pageMetadata(pages.missing, { canonical: false });

export default function NotFound() {
  return (
    <section className="frame error-page">
      <p className="kicker">Erreur 404</p><h1>Cette page manque à l’appel.</h1>
      <p>Retrouvez les éditions, les offres et le contact depuis l’accueil.</p>
      <a className="button" href={href('/')}>Revenir à l’accueil <span aria-hidden="true">↗</span></a>
    </section>
  );
}
