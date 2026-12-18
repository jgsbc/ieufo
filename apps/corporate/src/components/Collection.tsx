import { editions } from '../content/site';
import { href } from '../lib/site-url';
import { Visual } from './Visual';

export function Collection({ summary = false }: { summary?: boolean }) {
  return (
    <div className="collection-grid">
      {editions.map(edition => (
        <article className={'edition-card edition-' + edition.id} key={edition.id} id={summary ? undefined : edition.id}>
          <div className="edition-cover" data-depth><Visual name={edition.id} sizes="(max-width: 680px) 49vw, 20vw" /></div>
          <div className="edition-text">
            <p className="edition-reference">{edition.reference}</p>
            <h3>{edition.title}</h3>
            {!summary && <p>{edition.summary}</p>}
            <a className="text-link" href={summary ? href('/magazines/#' + edition.id) : edition.issueUrl}>{summary ? 'Découvrir l’édition' : <>Lire ce numéro<span aria-hidden="true">↗</span></>}</a>
          </div>
        </article>
      ))}
    </div>
  );
}
