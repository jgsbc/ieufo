import { Collection } from '../../components/Collection';
import { Closing, JsonLd, PageIntro } from '../../components/Interior';
import { editions, editorial, mediaUrl, pages, readerUrl } from '../../content/site';
import { metadata as pageMetadata } from '../../lib/seo';
import { absolute, href } from '../../lib/site-url';

export const metadata = pageMetadata(pages.magazines);

export default function Magazines() {
  return (
    <>
      <PageIntro label="Nos magazines" path={pages.magazines.path} title="Nos magazines de territoire." layout="collection"
        lead="Il était une fois se décline dans l’Ouest lyonnais, en Beaujolais et en Vallée du Rhône. Un hors-série est consacré au Val de Saône. Retrouvez les reportages, portraits et bonnes adresses du média.">
        <a className="button" href={readerUrl}>Lire les magazines <span aria-hidden="true">↗</span></a>
      </PageIntro>
      <section className="content-section collection-page collection-scene" data-passage data-surface="paper">
        <div className="frame">
          <div className="collection-intro">
            <h2>La collection <em>Il était une fois</em></h2>
            <p>{editorial.selection}</p>
          </div>
          <Collection />
          <p className="collection-note">Cette sélection est datée. Retrouvez les <a href={mediaUrl}>derniers numéros</a> et les <a href={readerUrl}>archives du média</a>. Pour présenter votre activité, consultez <a href={href('/medias-et-visibilite/')}>l’offre annonceurs</a>.</p>
        </div>
      </section>
      <Closing title="Un projet avec nos magazines ?" />
      <JsonLd value={{ '@context': 'https://schema.org', '@graph': editions.map(edition => ({
        '@type': edition.kind,
        '@id': absolute(pages.magazines.path) + '#' + edition.id,
        name: edition.title,
        url: absolute(pages.magazines.path) + '#' + edition.id,
        description: edition.summary,
        spatialCoverage: { '@type': 'Place', name: edition.territory },
        publisher: { '@id': absolute('/') + '#organisation' },
        ...(edition.kind === 'Periodical' ? { hasPart: { '@type': 'PublicationIssue', name: edition.reference, url: edition.issueUrl } } : {}),
      })) }} />
    </>
  );
}
