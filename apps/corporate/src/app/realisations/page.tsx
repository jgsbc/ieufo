import { Closing, IntroPlate, PageIntro } from '../../components/Interior';
import { FolioDetail, Visual } from '../../components/Visual';
import { editions, pages, readerUrl } from '../../content/site';
import { metadata as pageMetadata } from '../../lib/seo';
import { href } from '../../lib/site-url';

export const metadata = pageMetadata(pages.work);

export default function Work() {
  return (
    <>
      <PageIntro label="Réalisations" path={pages.work.path} title="Des magazines, des regards." layout="portfolio"
        plate={<IntroPlate image="spread" sizes="(max-width: 700px) 96vw, 70vw">« En tête à tête », folios 8–9 · <em>Il était une fois dans l’Ouest</em></IntroPlate>}
        lead="Couvertures, folios et photographies de reportage montrent le travail de RODEOH Éditions sur ses propres publications. Le n° 39 de l’Ouest permet de suivre le portrait d’Audrey Thirial de la couverture à l’entretien.">
        <a className="button" href="#numero-39">Découvrir le numéro 39 <span aria-hidden="true">↓</span></a>
      </PageIntro>
      <article id="numero-39" className="case-section portfolio-case" data-passage data-surface="paper">
        <div className="frame case-inner">
          <div><p className="kicker">Édition propre · Juin 2026</p><h2>Dans l’Ouest, n° 39</h2>
            <p>Pour la rubrique « En tête à tête », ce numéro rencontre Audrey Thirial, fresquiste et muraliste. La couverture place l’artiste devant une de ses compositions. Dans l’ouverture, le portrait et les scènes de création donnent un autre rythme à la lecture.</p>
            <p>RODEOH Éditions publie le numéro. Amélie Clairet signe l’entretien. Le portrait source reproduit en détail est crédité à Audace Studio.</p>
            <a className="text-link" href={readerUrl}>Retrouver le numéro dans les archives <span aria-hidden="true">↗</span></a>
            <a className="text-link case-service-link" href={href('/edition-sur-mesure/')}>Découvrir la création de magazines sur mesure</a>
          </div>
        </div>
        <div className="frame case-photos">
          <figure><Visual name="cover" sizes="(max-width: 700px) 54vw, 27vw" /><figcaption>Couverture du numéro 39 · RODEOH Éditions</figcaption></figure>
          <figure data-depth><Visual name="detail" sizes="(max-width: 700px) 92vw, 59vw" /><figcaption>Portrait d’Audrey Thirial · Audace Studio</figcaption></figure>
          <FolioDetail name="contrechamp" className="case-detail" sizes="29vw" />
        </div>
      </article>
      <section className="scene portfolio-second" data-passage data-surface="shell">
        <div className="frame second-story">
          <figure><div className="scene-window"><Visual name="habitat" sizes="(max-width: 760px) 94vw, 62vw" /></div>
            <figcaption>Piénu · n° 39 dans l’Ouest · Audace Studio</figcaption></figure>
          <div className="scene-copy"><p className="kicker">Un autre regard dans le même numéro</p><h2>Habiter autrement.</h2>
            <p>Pour un sujet d’habitat, le plan large situe les personnes, le lieu et son environnement. Cette photographie du dossier Piénu appartient au même numéro que l’entretien avec Audrey Thirial.</p>
            <a className="text-link" href={href('/magazines/#ouest')}>Voir les numéros de l’Ouest sélectionnés</a></div>
        </div>
      </section>
      <section className="scene portfolio-terroir" data-passage data-surface="ochre">
        <div className="frame terroir-grid">
          <div className="scene-copy"><p className="kicker">Photographie de territoire</p><h2>Changer d’échelle.</h2>
            <p>Un paysage et un détail situent l’histoire. Ici, une voiture bleue tranche sur les lignes du vignoble.</p>
            <a className="text-link" href={href('/magazines/')}>Feuilleter la collection</a></div>
          <figure><div className="scene-window"><Visual name="coteaux" sizes="(max-width: 760px) 80vw, 42vw" /></div>
            <figcaption>Domaine Coteaux d’Or · reportage photographique · Audace Studio</figcaption></figure>
        </div>
      </section>
      <section className="frame content-section portfolio-index" data-passage data-surface="mist">
        <h2>Les quatre publications</h2>
        <div className="process-grid">
          {editions.map(edition => <article key={edition.id}><h3>{edition.title}</h3><p>{edition.reference}</p>
            <a className="text-link" href={href('/magazines/#' + edition.id)}>Voir l’édition</a></article>)}
        </div>
      </section>
      <Closing title="Et si nous parlions de votre magazine ?" />
    </>
  );
}
