import { Collection } from '../components/Collection';
import Lasso from '../components/Lasso';
import { Closing } from '../components/Interior';
import { FolioDetail, Visual } from '../components/Visual';
import { editorial, pages, services } from '../content/site';
import { metadata as pageMetadata } from '../lib/seo';
import { href } from '../lib/site-url';

export const metadata = pageMetadata(pages.home);

export default function Home() {
  return (
    <>
      <section className="story" data-story data-edition-story aria-labelledby="titre">
        <div className="stage" data-stage data-depth>
          <div className="hero-writing">
            <p className="kicker hero-kicker">Éditer · Raconter · Faire connaître</p>
            <h1 id="titre"><span>Maison d’édition.</span>{' '}<br />Magazines{' '}<br /><em>sur mesure.</em></h1>
            <p className="hero-lead">RODEOH Éditions crée des magazines pour les entreprises et les marques, édite <em>Il était une fois</em> et prolonge les histoires en images et en contenus.</p>
          </div>
          <div className="hero-rail">
            <div className="hero-actions">
              <a className="button" href={href('/contact/')}>Parlons de votre projet <Lasso /></a>
              <a className="text-link" href={href('/magazines/')}>Nos magazines <span aria-hidden="true">↘</span></a>
            </div>
            <a className="hero-index" href="#savoir-faire" aria-label="Aller à nos savoir-faire"><span aria-hidden="true">↓</span></a>
          </div>
          <figure className="stage-visual" data-visual>
            <div className="stage-art">
              <div className="story-photo-window">
                <Visual name="fresco" priority className="story-fresco" sizes="(max-width: 700px) 100vw, 70vw" />
              </div>
              <div className="story-paper" aria-hidden="true" />
              <div className="story-page-window">
                <Visual name="spread" inViewport className="story-spread" sizes="(max-width: 700px) 95vw, 65vw" />
              </div>
              <div className="story-detail-window">
                <Visual name="detail" inViewport className="story-detail" sizes="(max-width: 700px) 100svh, 67vw" />
              </div>
              <Visual name="cover" inViewport className="story-cover" sizes="(max-width: 700px) 27vw, 18vw" />
            </div>
            <figcaption className="stage-caption">
              <span><strong>Il était une fois dans l’Ouest</strong><small>N° 39 · Juin 2026 · Audace Studio</small></span>
              <span className="phase-label" aria-hidden="true">
                <span className="label-cover">Couverture</span><span className="label-spread">Double page</span><span className="label-detail">Détail</span>
                <span className="phase-progress" />
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="home-services home-chapters" id="savoir-faire" data-passage data-surface="mist">
        <div className="frame">
          <div className="chapter-opening">
            <div className="scene-copy">
              <p className="kicker">Nos savoir-faire</p>
              <h2>De la page<br /><em>à la rencontre.</em></h2>
              <p>{editorial.home}</p>
              <a className="text-link" href={href('/realisations/')}>Voir notre travail <span aria-hidden="true">↗</span></a>
            </div>
            <figure className="chapter-photo" data-depth>
              <div className="scene-window"><Visual name="joy" sizes="(max-width: 760px) 94vw, 58vw" /></div>
              <figcaption>Joy · geste textile · Audace Studio</figcaption>
            </figure>
            <article className="chapter-edition">
              <a href={href(services.edition.slug)}><h3>{services.edition.label}</h3>
                <p>{services.edition.brief}</p><Lasso /></a>
            </article>
          </div>
          <div className="chapter-spread">
            <article className="chapter-annonceurs">
              <a href={href(services.annonceurs.slug)}><h3>{services.annonceurs.label}</h3>
                <p>{services.annonceurs.brief}</p><Lasso /></a>
            </article>
            <article className="chapter-digital">
              <a href={href(services.digital.slug)}><h3>{services.digital.label}</h3>
                <p>{services.digital.brief}</p><Lasso /></a>
            </article>
          </div>
        </div>
      </section>
      <section className="home-collection collection-scene" data-passage data-surface="citron">
        <div className="frame">
          <header className="collection-intro">
            <div><p className="kicker">Les publications de la maison</p><h2>Quatre numéros,<br />des histoires d’ici.</h2></div>
            <div><p><em>Il était une fois</em> suit celles et ceux qui font vivre l’Ouest lyonnais, le Beaujolais, la Vallée du Rhône et le Val de Saône.</p>
              <a className="text-link" href={href('/magazines/')}>Explorer la collection <span aria-hidden="true">↗</span></a></div>
          </header>
          <Collection summary />
        </div>
      </section>
      <section className="work-feature home-reportage" data-passage data-surface="stone">
        <div className="frame reportage-grid">
          <div className="scene-copy"><p className="kicker">Dans les pages · n° 39</p><h2>L’art du portrait.</h2>
            <p>De la fresque à la couverture, une rencontre avec Audrey Thirial et les choix qui lui donnent sa place dans le magazine.</p>
            <a className="text-link" href={href('/realisations/#numero-39')}>Ouvrir le numéro 39 <span aria-hidden="true">↗</span></a></div>
          <figure className="reportage-spread">
            <div className="scene-window"><Visual name="spread" sizes="(max-width: 760px) 96vw, 65vw" /></div>
            <figcaption><em>Il était une fois dans l’Ouest</em>, folios 8–9 · entretien Amélie Clairet</figcaption>
          </figure>
          <FolioDetail name="contrechamp" className="reportage-detail" sizes="(max-width: 760px) 58vw, 30vw" />
        </div>
      </section>
      <Closing composed />
    </>
  );
}
