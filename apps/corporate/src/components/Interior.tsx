import type { ReactNode } from 'react';
import { advertiserUrl, editorial, mediaUrl, services, type ServiceKey } from '../content/site';
import { href } from '../lib/site-url';
import { breadcrumbs, serviceData } from '../lib/seo';
import { Visual } from './Visual';
import Lasso from './Lasso';

export function JsonLd({ value }: { value: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }} />;
}

type IntroLayout = 'atelier' | 'collection' | 'annonceurs' | 'digital' | 'portfolio' | 'maison' | 'contact';

export function PageIntro({ label, path, title, lead, children, layout, plate }: {
  label: string; path: string; title: string; lead: string; children?: ReactNode;
  layout?: IntroLayout; plate?: ReactNode;
}) {
  return (
    <header className={'page-intro editorial-intro ' + (layout ? 'intro-' + layout : 'intro-note')} data-passage={layout}
      data-surface={layout === 'atelier' ? 'ochre' : layout === 'annonceurs' ? 'citron' : layout === 'digital' || layout === 'maison' ? 'shell' : layout === 'collection' || layout === 'portfolio' ? 'mist' : undefined}>
      <div className="frame">
        <nav aria-label="Fil d’Ariane" className="crumb"><a href={href('/')}>Accueil</a><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>
        <div className="intro-grid">
          <h1>{title}</h1>
          <div className="intro-copy"><p className="lead">{lead}</p>{children}</div>
          {plate}
        </div>
      </div>
      <JsonLd value={breadcrumbs(label, path)} />
    </header>
  );
}

export function IntroPlate({ image, sizes, children, priority = false }: {
  image: 'fresco' | 'cover' | 'spread' | 'detail' | 'atelier' | 'habitat' | 'mustaang' | 'aude' | 'ouest'; sizes: string; children: ReactNode; priority?: boolean;
}) {
  return (
    <figure className="intro-plate">
      <div className="plate-media" data-depth><Visual name={image} inViewport priority={priority} sizes={sizes} /></div>
      <figcaption>{children}</figcaption>
    </figure>
  );
}

export function Closing({ title = 'Parlons de votre projet.', composed = false, action = '/contact/', label = 'Contacter la maison' }: {
  title?: string; composed?: boolean; action?: string; label?: string;
}) {
  return (
    <section className={composed ? 'closing closing-composed' : 'closing'} data-passage data-surface="paper">
      <div className="frame closing-inner">
        <h2>{title}</h2>
        <a className="button button-light" href={href(action)}>{label} <Lasso /></a>
      </div>
    </section>
  );
}

function EditionScenes() {
  const service = services.edition;
  return (
    <>
      <section id="preuve-edition" className="scene edition-evidence" data-passage data-surface="mist">
        <div className="frame edition-evidence-grid">
          <div className="scene-copy">
            <p className="kicker">Édition propre · n° 39 et 40</p>
            <h2>De la matière à la double page.</h2>
            <p>{editorial.editionProof}</p>
            <a className="text-link" href={href('/realisations/#numero-39')}>Voir le cas du n° 39 et ses crédits <span aria-hidden="true">↗</span></a>
          </div>
          <figure className="edition-spread" data-depth>
            <div className="scene-window"><Visual name="spread40" sizes="(max-width: 760px) 90vw, 57vw" /></div>
            <figcaption>« En tête à tête », ouverture du n° 40, pages 8–9 · RODEOH Éditions</figcaption>
          </figure>
          <figure className="edition-subject">
            <div className="scene-window"><Visual name="habitat" sizes="(max-width: 760px) 80vw, 34vw" /></div>
            <figcaption>Piénu · sujet habitat du n° 39 · Audace Studio</figcaption>
          </figure>
        </div>
      </section>
      <section className="frame scene edition-method" data-passage data-surface="paper">
        <div className="scene-copy"><p className="kicker">De la commande à la maquette</p><h2>{service.sectionsHeading}</h2></div>
        <ol className="method-steps">
          {service.sections.map(section => <li key={section.title}><h3>{section.title}</h3><p>{section.text}</p></li>)}
        </ol>
      </section>
    </>
  );
}

function AdvertiserScenes() {
  const service = services.annonceurs;
  return (
    <>
      <section id="formats" className="frame scene ad-formats" data-passage data-surface="paper">
        <div className="scene-copy"><p className="kicker">Pour les annonceurs</p><h2>{service.sectionsHeading}</h2>
          <p>Présenter un savoir-faire, annoncer une ouverture ou développer un sujet : chaque format a une fonction.</p></div>
        <div className="format-grid">
          {service.sections.map((format, index) => (
            <article key={format.title} className={'format-panel format-' + (index + 1)}>
              <div className="format-diagram" aria-hidden="true"><i /><i /><i /></div>
              <h3>{format.title}</h3><p>{format.text}</p>
            </article>
          ))}
        </div>
        <a className="text-link" href={advertiserUrl}>Voir les formats présentés par le média <span aria-hidden="true">↗</span></a>
      </section>
      <section className="scene ad-proof" data-passage data-surface="citron">
        <div className="frame ad-proof-grid">
          <div className="scene-copy">
            <p className="kicker">Encarts parus · Dans l’Ouest, n° 40</p><h2>Un visuel, une page.</h2>
            <p>Les premières pages du numéro montrent deux façons de composer un encart bijouterie. Tisseront aligne les pièces sur le blanc du papier. La Brune &amp; La Blonde choisit un seul gros plan.</p>
            <a className="text-link" href="https://www.calameo.com/read/0048557177476b1b47799">Voir les pages 2 et 3 dans le magazine <span aria-hidden="true">↗</span></a>
          </div>
          <figure className="ad-pair" data-depth>
            <div className="ad-pair-images">
              <div className="scene-window"><Visual name="advertTisseront" sizes="(max-width: 760px) 41vw, 23vw" /></div>
              <div className="scene-window"><Visual name="advertBrune" sizes="(max-width: 760px) 41vw, 23vw" /></div>
            </div>
            <figcaption>Tisseront et La Brune &amp; La Blonde · détails des pages 2–3 · RODEOH Éditions</figcaption>
          </figure>
        </div>
      </section>
      <section className="scene ad-territory" data-passage data-surface="sage">
        <div className="frame territory-grid">
          <figure className="territory-photo" data-depth>
            <div className="scene-window"><Visual name="pierre" sizes="(max-width: 760px) 88vw, 48vw" /></div>
            <figcaption>Éclat de Pierre · photographie de gastronomie · Audace Studio</figcaption>
          </figure>
          <div className="scene-copy"><p className="kicker">Du support au territoire</p><h2>Des magazines de proximité.</h2>
            <p>{editorial.advertiserTerritory} <a href={mediaUrl}>Consulter la diffusion annoncée par le média</a>.</p>
            <a className="text-link" href={href('/magazines/')}>Comparer les éditions <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}

function DigitalScenes() {
  const service = services.digital;
  return (
    <>
      <section id="formules" className="scene digital-sequence" data-passage data-surface="stone">
        <div className="frame">
          <div className="scene-copy"><p className="kicker">Du sujet au calendrier</p><h2>{service.sectionsHeading}</h2>
            <p>Définir quoi montrer, produire des contenus, puis les décliner. Les formules correspondent à des besoins différents.</p></div>
          <div className="digital-rhythm">
            {service.sections.map((section, index) => (
              <article key={section.title} className={'digital-panel digital-' + (index + 1)}>
                <p className="digital-use">{['Faire le point', 'Montrer son activité', 'Décliner un sujet'][index]}</p>
                <h3>{section.title}</h3><p>{section.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="frame scene digital-brief" data-passage data-surface="paper">
        <div className="scene-copy"><p className="kicker">Méthode de production</p><h2>Un reportage, plusieurs formats.</h2>
          <p>{editorial.digitalMethod} Un <a href={href("/medias-et-visibilite/#formats")}>publireportage</a> peut aussi fournir une matière à décliner, selon les droits convenus.</p>
          <figure className="digital-context" data-depth>
            <div className="scene-window"><Visual name="cafe" sizes="(max-width: 760px) 90vw, 42vw" /></div>
            <figcaption>Une histoire de café · photographie de reportage · Audace Studio</figcaption>
          </figure>
          <a className="text-link" href={href('/contact/?projet=digital')}>Préparer un brief de contenus <Lasso /></a>
        </div>
        <dl className="format-brief">
          <div><dt>Vidéo / Reel</dt><dd>Un sujet, un angle, les plans et la version à valider.</dd></div>
          <div><dt>Story</dt><dd>Une actualité ou une séquence courte selon le canal.</dd></div>
          <div><dt>Carrousel</dt><dd>Des extraits ordonnés et légendés pour prolonger un entretien.</dd></div>
        </dl>
      </section>
    </>
  );
}

export function ServicePage({ topic }: { topic: ServiceKey }) {
  const service = services[topic];
  const action = '/contact/?projet=' + topic;
  const layout = { edition: 'atelier', annonceurs: 'annonceurs', digital: 'digital' } as const;
  const ServiceScenes = { edition: EditionScenes, annonceurs: AdvertiserScenes, digital: DigitalScenes }[topic];
  const plate = {
    edition: <IntroPlate image="mustaang" sizes="(max-width: 760px) 80vw, 44vw" priority>Mustaang · reportage photographique · Audace Studio</IntroPlate>,
    annonceurs: <IntroPlate image="ouest" sizes="(max-width: 760px) 62vw, 29vw">Le support · n° 40 dans l’Ouest · RODEOH Éditions</IntroPlate>,
    digital: <aside className="intro-formats" aria-label="Formats proposés"><span>Vidéo</span><span>Story</span><span>Reel</span><span>Carrousel</span></aside>,
  }[topic];
  return (
    <div className={'editorial-service service-' + layout[topic]}>
      <PageIntro label={service.label} path={service.slug} title={service.h1} lead={service.intro} layout={layout[topic]} plate={plate}>
        <a className="button" href={href(action)}>{service.cta} <Lasso /></a>
      </PageIntro>
      <ServiceScenes />
      <section className="frame question-section">
        <h2>Préparer votre projet</h2>
        <div>{service.questions.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
          {topic === 'annonceurs' && <a className="text-link" href={advertiserUrl}>Consulter la page annonceurs du média <span aria-hidden="true">↗</span></a>}
        </div>
      </section>
      <Closing title={topic === 'annonceurs' ? 'Quelle parution pour votre activité ?' : topic === 'digital' ? 'Quels contenus pour votre activité ?' : 'Votre prochain magazine ?'}
        action={action} label={service.cta} />
      <JsonLd value={serviceData(service)} />
    </div>
  );
}
