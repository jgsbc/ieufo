'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import Lasso from './Lasso';
import { services, type ServiceKey } from '../content/site';
import { href } from '../lib/site-url';
import { Visual } from './Visual';

const samples: Record<ServiceKey, string> = {
  edition: 'Imaginer le premier numéro d’un magazine de marque.',
  annonceurs: 'Présenter un atelier fictif dans un magazine de territoire.',
  digital: 'Préparer un portrait vidéo pour les réseaux d’un commerce fictif.',
};

const scenes = {
  edition: {
    image: 'spread40',
    caption: '« En tête à tête », n° 40, pages 8–9 · RODEOH Éditions',
    context: 'Quel sujet mérite son propre magazine ? Précisez le lectorat, l’angle et la parution que vous imaginez.',
  },
  annonceurs: {
    image: 'advertTisseront',
    caption: 'Tisseront, détail d’un encart paru dans l’Ouest, n° 40 · RODEOH Éditions',
    context: 'Quelle activité souhaitez-vous faire connaître ? Indiquez le territoire, la parution souhaitée et le message à mettre en avant.',
  },
  digital: {
    image: 'cafe',
    caption: 'Une histoire de café, photographie de reportage · Audace Studio',
    context: 'Quel geste, lieu ou savoir-faire voulez-vous montrer ? Précisez le canal, le format et le moment de diffusion envisagés.',
  },
} as const;

function locationProject(): ServiceKey {
  const value = new URLSearchParams(window.location.search).get('projet');
  return value === 'annonceurs' || value === 'digital' ? value : 'edition';
}

function onLocationChange(callback: () => void) {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
}

export default function ContactDemo({ introduction }: { introduction: ReactNode }) {
  const initialProject = useSyncExternalStore(onLocationChange, locationProject, () => 'edition' as const);
  const [selected, setSelected] = useState<ServiceKey | null>(null);
  const [withDescription, setWithDescription] = useState(true);
  const [result, setResult] = useState<'complete' | 'incomplete' | 'reset' | null>(null);
  const topic = selected ?? initialProject;
  const scene = scenes[topic];
  const [plate, setPlate] = useState<{ shown: ServiceKey; under?: ServiceKey }>({ shown: 'edition' });
  const pending = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (topic === plate.shown) return;
    const image = pending.current?.querySelector('img');
    if (!image) return;
    let active = true;
    const show = () => {
      void image.decode().then(() => {
        if (active) setPlate(current => current.shown === topic ? current : { shown: topic, under: current.shown });
      }, () => {});
    };
    image.addEventListener('load', show, { once: true });
    show();
    return () => {
      active = false;
      image.removeEventListener('load', show);
    };
  }, [plate.shown, topic]);

  function reset() {
    setSelected(null);
    setWithDescription(true);
    setResult('reset');
  }

  return (
    <div className="contact-composition" data-project={topic} data-reveal={selected !== null || result === 'reset' ? '' : undefined}>
      <div className="frame contact-spread">
        <div className="contact-heading">{introduction}</div>
        <fieldset className="contact-intents demo-controls">
          <legend>Type de projet</legend>
          {(Object.keys(services) as ServiceKey[]).map(key => (
            <label className="contact-choice" key={key}>
              <input type="radio" name="projet" checked={topic === key}
                onChange={() => { setSelected(key); setResult(null); }} />
              <span>{services[key].label}</span>
            </label>
          ))}
        </fieldset>
        <div className="contact-stage" data-depth>
          {[...new Set([plate.shown, plate.under ?? plate.shown, topic])].map(key => (
            <figure key={key} data-contact-plate={key}
              data-plate-shown={key === plate.shown ? '' : undefined}
              data-plate-under={key === plate.under ? '' : undefined}
              data-plate-initial={!plate.under ? '' : undefined}
              aria-hidden={key !== plate.shown ? true : undefined}>
              <div className="contact-image" ref={key === topic ? pending : undefined}>
                <Visual name={scenes[key].image} sizes="(max-width: 760px) 90vw, 48vw" inViewport priority={key === 'edition'} />
              </div>
              <figcaption>{scenes[key].caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <section className="frame contact-section contact-simulation" aria-labelledby="titre-simulation">
      <div className="contact-context">
        <p className="kicker">Recette locale</p>
        <h2 id="titre-simulation">Simuler une demande.</h2>
        <div className="contact-brief" aria-live="polite" aria-atomic="true">
          <h3>{services[topic].label}</h3>
          <p>{scene.context}</p>
        </div>
        <p>Les valeurs sont fictives et verrouillées. Cet aperçu ne transmet ni ne conserve de données.</p>
        <noscript>
          <p>Les exemples restent consultables. Retrouvez les détails de chaque offre.</p>
          <ul>{Object.values(services).map(service => <li key={service.slug}><a href={href(service.slug)}>{service.label}</a></li>)}</ul>
        </noscript>
      </div>
      <div className="contact-sheet">
        <div className="demo-fields">
          <label>Organisation fictive<input value="Atelier Exemple" readOnly /></label>
          <label>Adresse fictive<input value="exemple@atelier.invalid" readOnly /></label>
          <label>Exemple de projet<textarea value={withDescription ? samples[topic] : ''} readOnly rows={3} /></label>
        </div>
        <div className="demo-controls">
          <label className="choice"><input type="checkbox" checked={withDescription}
            onChange={event => { setWithDescription(event.target.checked); setResult(null); }} /> Inclure l’exemple de description</label>
          <div className="demo-actions">
            <button type="button" className="button" onClick={() => setResult(withDescription ? 'complete' : 'incomplete')}>Simuler la demande <Lasso /></button>
            <button type="button" className="plain-button" onClick={reset}>Réinitialiser</button>
          </div>
          <p className="demo-status" data-status={result ?? 'idle'} role="status">
            {result === 'complete' && 'Simulation terminée. Aucun message envoyé.'}
            {result === 'incomplete' && 'Simulation incomplète. Incluez l’exemple de description pour continuer.'}
            {result === 'reset' && 'Exemple réinitialisé.'}
          </p>
        </div>
      </div>
      </section>
    </div>
  );
}
