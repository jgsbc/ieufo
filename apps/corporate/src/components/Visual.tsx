/* next/image optimization runs on a server. These local variants are generated for the static export. */
/* eslint-disable @next/next/no-img-element */
import { href } from '../lib/site-url';

const visuals = {
  logo: { stem: 'rodeoh-noir', sizes: [440], width: 440, height: 147, alt: 'RODEOH Éditions' },
  advertTisseront: { stem: 'encart-tisseront', sizes: [320, 560], width: 560, height: 710, alt: 'Détail d’un encart Tisseront présentant des bijoux sur fond blanc' },
  advertBrune: { stem: 'encart-brune', sizes: [320, 560], width: 560, height: 661, alt: 'Détail d’un encart La Brune & La Blonde, avec une chaîne et un diamant devant des lèvres rouges' },
  spread40: { stem: 'double-page-40', sizes: [560, 1040], width: 1040, height: 718, alt: 'Ouverture de la rubrique En tête à tête du numéro 40, avec titre turquoise et portrait en noir et blanc' },
  fresco: { stem: 'fresque', sizes: [540, 760, 900, 1440], width: 1440, height: 1321, alt: 'Audrey Thirial assise devant une fresque, chaussures rouges au premier plan' },
  cover: { stem: 'couverture', sizes: [360, 720], width: 720, height: 1018, alt: 'Couverture du numéro 39 d’Il était une fois dans l’Ouest, avec Audrey Thirial devant une fresque' },
  spread: { stem: 'folios', sizes: [640, 1280, 1760], width: 1760, height: 1245, alt: 'Double page des folios 8 et 9 : portrait d’Audrey Thirial et scènes de création' },
  detail: { stem: 'portrait', sizes: [540, 900, 1440], width: 1440, height: 993, alt: 'Portrait noir et blanc d’Audrey Thirial dans l’embrasure d’une porte' },
  geste: { stem: 'geste', sizes: [308, 413], width: 413, height: 530, alt: 'Une main dessine une composition sur une tablette' },
  contrechamp: { stem: 'contrechamp', sizes: [420, 855], width: 855, height: 593, alt: 'Audrey Thirial vue en plongée derrière un cadre rouge' },
  territoire: { stem: 'territoire', sizes: [480, 1024], width: 1024, height: 1176, alt: 'Des cagettes de fruits rouges alignées dans un reportage sur les producteurs de l’Ouest' },
  atelier: { stem: 'atelier', sizes: [480, 720, 960], width: 960, height: 960, alt: 'Une grande table sous une suspension, avec un escalier au fond de la Maison Orangerie' },
  table: { stem: 'table', sizes: [480, 960], width: 960, height: 1440, alt: 'Une assiette servie à une table en terrasse, sur fond de jardin, à Limonest' },
  habitat: { stem: 'habitat', sizes: [480, 1100], width: 1100, height: 733, alt: 'Deux personnes devant un habitat en bois, entourées de verdure' },
  joy: { stem: 'revue-joy', sizes: [480, 960], width: 960, height: 640, alt: 'Des mains travaillent un tissu ajouré' },
  francs: { stem: 'revue-francs', sizes: [480, 960], width: 960, height: 640, alt: 'Artisan au milieu des outils de son atelier' },
  coteaux: { stem: 'revue-coteaux', sizes: [432, 864], width: 864, height: 1296, alt: 'Une voiture bleue devant le vignoble' },
  cafe: { stem: 'revue-cafe', sizes: [432, 864], width: 864, height: 1296, alt: 'Des grains de café sont brassés pendant la torréfaction' },
  mustaang: { stem: 'revue-mustaang', sizes: [480, 960], width: 960, height: 640, alt: 'Un salon aux tons chauds sous une voûte' },
  aude: { stem: 'revue-aude', sizes: [432, 864], width: 864, height: 1296, alt: 'Aude assise dans un atelier, devant des étagères chargées de pièces' },
  pierre: { stem: 'revue-pierre', sizes: [432, 864], width: 864, height: 1296, alt: 'Une assiette de légumes dressée sur une table de restaurant' },
  ouest: { stem: 'numero-ouest', sizes: [220, 400], width: 400, height: 553, alt: 'Couverture turquoise du numéro 40 dans l’Ouest' },
  beaujolais: { stem: 'numero-beaujolais', sizes: [220, 400], width: 400, height: 566, alt: 'Couverture orange du numéro 3 en Beaujolais' },
  rhone: { stem: 'numero-rhone', sizes: [220, 400], width: 400, height: 566, alt: 'Couverture jaune du premier numéro en Vallée du Rhône' },
  'val-de-saone': { stem: 'numero-saone', sizes: [220, 400], width: 400, height: 566, alt: 'Couverture violette du hors-série Val de Saône' },
};

export function Visual({ name, sizes, priority = false, inViewport = false, className }: {
  name: keyof typeof visuals; sizes: string; priority?: boolean; inViewport?: boolean; className?: string;
}) {
  const visual = visuals[name];
  const file = (width: number) => href(`/magazine/${visual.stem}-${width}.webp`);
  return (
    <img className={className} src={file(visual.sizes[0])}
      srcSet={visual.sizes.map(width => `${file(width)} ${width}w`).join(', ')}
      sizes={sizes} width={visual.width} height={visual.height} alt={visual.alt}
      loading={priority || inViewport ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : inViewport ? 'low' : undefined}
      decoding="async" />
  );
}

export function FolioDetail({ name, className, sizes }: {
  name: 'geste' | 'contrechamp'; className: string; sizes: string;
}) {
  return (
    <figure className={'folio-detail ' + className}>
      <div className="folio-window"><Visual name={name} sizes={sizes} /></div>
      <figcaption className="folio-credit">
        <span>RODEOH Éditions</span>
        <details><summary>Repère dans le numéro</summary><span>Détail du folio 9</span></details>
      </figcaption>
    </figure>
  );
}
