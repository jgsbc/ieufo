export const brand = 'RODEOH Éditions';
export const publisher = {
  legalName: 'RODEOH',
  siren: '942247529',
  city: 'Champagne-au-Mont-d’Or',
  registry: 'https://annuaire-entreprises.data.gouv.fr/entreprise/rodeoh-942247529',
};
export const mediaUrl = 'https://iletaitunefoisdanslouestlemag.com';
export const readerUrl = mediaUrl + '/lire-le-mag/';
export const advertiserUrl = mediaUrl + '/annonceurs/';

export const navigation = [
  { href: '/edition-sur-mesure/', label: 'Éditions sur mesure' },
  { href: '/magazines/', label: 'Nos magazines' },
  { href: '/medias-et-visibilite/', label: 'Devenir annonceur' },
  { href: '/communication/', label: 'Communication digitale' },
  { href: '/la-maison/', label: 'La maison' },
] as const;

export const editions = [
  {
    id: 'ouest', title: 'Il était une fois dans l’Ouest', territory: 'Ouest lyonnais',
    reference: 'N° 40 · Octobre 2026', kind: 'Periodical',
    issueUrl: 'https://www.calameo.com/read/0048557177476b1b47799',
    summary: 'Portraits, rencontres et bonnes adresses dans l’Ouest lyonnais. Le numéro 40 marque les dix ans du magazine.',
  },
  {
    id: 'beaujolais', title: 'Il était une fois en Beaujolais', territory: 'Beaujolais',
    reference: 'N° 3 · Été 2026', kind: 'Periodical',
    issueUrl: 'https://www.calameo.com/read/004855717e4b1c885fe25',
    summary: 'L’édition consacrée au Beaujolais rejoint la collection avec ses propres numéros. Le numéro 3 est le numéro d’été 2026.',
  },
  {
    id: 'val-de-saone', title: 'Il était une fois · Val de Saône', territory: 'Val de Saône',
    reference: 'Hors-série · Printemps 2026', kind: 'PublicationIssue',
    issueUrl: 'https://www.calameo.com/read/00485571782b2df01e9f7',
    summary: 'Un hors-série consacré au Val de Saône, paru au printemps 2026 et disponible dans les archives du média.',
  },
  {
    id: 'rhone', title: 'Il était une fois en Vallée du Rhône', territory: 'Vallée du Rhône',
    reference: 'N° 1 · Printemps 2026', kind: 'Periodical',
    issueUrl: 'https://www.calameo.com/read/004855717f1bf2170af02',
    summary: 'Le premier numéro consacré à la Vallée du Rhône présente les personnes et les lieux du territoire.',
  },
] as const;

type Section = { title: string; text: string };
type Service = {
  slug: string; label: string; h1: string; title: string; description: string;
  brief: string; intro: string; sectionsHeading: string;
  sections: readonly Section[]; questions: readonly Section[]; cta: string;
  area?: readonly string[];
};
export const services = {
  edition: {
    slug: '/edition-sur-mesure/', label: 'Éditions sur mesure', h1: 'Création de magazines sur mesure',
    title: 'Création de magazines d’entreprise et de marque sur mesure',
    description: 'Création de magazines d’entreprise, de marque et de magazines clients. RODEOH Éditions réunit direction éditoriale, rédaction, photographie et maquette jusqu’au bon à tirer.',
    brief: 'Un magazine d’entreprise ou de marque, pensé avec vous de l’angle à la page.',
    intro: 'RODEOH Éditions conçoit des magazines sur mesure pour les entreprises et les marques. Du sommaire au bon à tirer, nous réunissons entretien, rédaction, photographie et maquette. Un magazine client peut transmettre votre savoir-faire ou faire découvrir votre univers.',
    sectionsHeading: 'Du premier angle au bon à tirer',
    sections: [
      { title: 'Cadrage éditorial', text: 'Nous définissons le lectorat, le format et la ligne éditoriale. Le sommaire fixe les rubriques et les sujets à produire.' },
      { title: 'Rédaction et photographie', text: 'Nous préparons les textes, les entretiens et les images prévus au projet. Les contributions de votre équipe et les droits se règlent avant la mise en page.' },
      { title: 'Maquette et mise en page', text: 'La maquette organise le rythme, les formats et les visuels. Les relectures conduisent au bon à tirer selon le périmètre convenu.' },
    ],
    questions: [
      { title: 'Que faut-il pour lancer un magazine d’entreprise ?', text: 'Une première idée du lectorat, des objectifs et du calendrier suffit pour engager la discussion. Nous précisons ensemble les rubriques, les livrables et les validations.' },
      { title: 'Que couvre le devis de création ?', text: 'Le devis dépend du format, du nombre de pages, des sujets à produire, des contenus que vous fournissez et des validations prévues. La fabrication et la diffusion se cadrent séparément selon le projet.' },
    ],
    cta: 'Préparer un devis éditorial',
  },
  annonceurs: {
    slug: '/medias-et-visibilite/', label: 'Devenir annonceur', h1: 'Publicité locale et publireportage',
    title: 'Publicité magazine dans l’Ouest lyonnais et le Beaujolais',
    description: 'Publireportage, encart publicitaire et dossier spécial dans les magazines de l’Ouest lyonnais et du Beaujolais. Demandez les formats et les parutions disponibles.',
    brief: 'Des formats pour faire connaître votre activité dans un magazine de territoire.',
    intro: 'RODEOH Éditions propose publireportages et encarts publicitaires dans ses magazines de proximité de l’Ouest lyonnais et du Beaujolais. Le publireportage raconte un métier ou un lieu. L’encart donne la priorité à un visuel, par exemple pour une ouverture.',
    sectionsHeading: 'Choisir le format adapté',
    sections: [
      { title: 'Publireportage', text: 'Entretien, texte, photographies et maquette présentent votre activité. Le caractère commercial est signalé et la page est soumise à validation avant parution.' },
      { title: 'Encart publicitaire', text: 'Un emplacement accueille votre création publicitaire. Pour annoncer une ouverture ou une actualité, précisez votre visuel, le territoire et la période.' },
      { title: 'Dossier spécial', text: '« Coup de Fourchette » donne davantage de place à un sujet de gastronomie, selon le programme du titre et la disponibilité.' },
    ],
    questions: [
      { title: 'Dans quels territoires puis-je annoncer ?', text: 'Le média présente ses offres annonceurs pour l’Ouest lyonnais et le Beaujolais. Pour une autre édition, dont le hors-série Val de Saône, demandez les possibilités et les parutions ouvertes.' },
      { title: 'Comment préparer une parution ?', text: 'Indiquez le territoire, la période et le format souhaités. L’équipe confirme la parution disponible, les éléments à fournir et, pour un publireportage, les étapes jusqu’au bon à tirer.' },
    ],
    cta: 'Demander les disponibilités',
    area: ['Ouest lyonnais', 'Beaujolais'],
  },
  digital: {
    slug: '/communication/', label: 'Communication digitale', h1: 'Création de contenus pour les commerces',
    title: 'Contenus pour les réseaux sociaux des commerces et artisans',
    description: 'Création de contenus pour les réseaux sociaux des commerces et artisans : diagnostic de visibilité, vidéos, stories, Reels et carrousels selon la formule.',
    brief: 'Vidéos, stories et formats sociaux pour présenter un commerce ou prolonger un reportage.',
    intro: 'RODEOH Éditions crée des vidéos, des stories et des contenus pour les réseaux sociaux des commerces et artisans. Un geste d’atelier, un produit ou une actualité peut devenir un sujet ponctuel ou une série de contenus.',
    sectionsHeading: 'Les formules de communication digitale',
    sections: [
      { title: 'Diagnostic Visibilité', text: 'Un état des lieux de vos réseaux sociaux et de votre fiche Google débouche sur trois priorités pour orienter vos contenus.' },
      { title: 'Présence Digitale', text: 'Des vidéos, des stories et du conseil éditorial pour montrer votre métier, un produit ou une actualité au fil des publications.' },
      { title: 'Rayonnement', text: 'Un calendrier éditorial et des déclinaisons en posts, carrousels ou Reels complètent les vidéos et stories. Un entretien peut nourrir plusieurs formats.' },
    ],
    questions: [
      { title: 'Peut-on prolonger un publireportage sur les réseaux ?', text: 'Un reportage peut être décliné en contenus courts lorsque les droits et les supports de diffusion sont confirmés ensemble.' },
      { title: 'Comment choisir entre les formules ?', text: 'Le diagnostic fixe les priorités, Présence Digitale suit votre actualité, Rayonnement organise calendrier et déclinaisons. Les contenus sont validés puis remis selon le périmètre convenu. Toute mise en ligne se décide à part.' },
    ],
    cta: 'Parler de vos contenus',
  },
} as const satisfies Record<string, Service>;
export type ServiceKey = keyof typeof services;

export const pages = {
  home: { path: '/', title: 'Maison d’édition et studio éditorial près de Lyon', description: 'RODEOH Éditions, près de Lyon, conçoit des magazines sur mesure, édite Il était une fois et crée des contenus pour les commerces et artisans.' },
  magazines: { path: '/magazines/', title: 'Il était une fois · Sélection de magazines de territoire', description: 'Sélection datée des magazines Il était une fois dans l’Ouest, en Beaujolais et en Vallée du Rhône, et du hors-série Val de Saône. Lecture et derniers numéros chez le média.' },
  work: { path: '/realisations/', title: 'Réalisations éditoriales et magazines de territoire', description: 'Les publications de RODEOH Éditions et les coulisses du numéro 39 dans l’Ouest : choix du portrait, couverture, entretien et double page.' },
  about: { path: '/la-maison/', title: 'La maison d’édition RODEOH et le média Il était une fois', description: 'RODEOH Éditions réunit direction éditoriale, rédaction, photographie et mise en page au service des magazines de territoire et des projets sur mesure.' },
  contact: { path: '/contact/', title: 'Parlons de votre projet', description: 'Préparez votre projet avec RODEOH Éditions : magazine sur mesure, parution publicitaire ou contenus pour les réseaux sociaux.' },
  legal: { path: '/mentions-legales/', title: 'Mentions légales', description: 'Informations d’édition et crédits de la version locale de RODEOH Éditions.' },
  privacy: { path: '/confidentialite/', title: 'Confidentialité', description: 'Fonctionnement du simulateur de contact et données utilisées dans la version locale de RODEOH Éditions.' },
  missing: { path: '/404.html', title: 'Page introuvable', description: 'Retrouvez les magazines, les offres et les autres pages du site de RODEOH Éditions.' },
} as const;

export const editorial = {
  home: 'Depuis Champagne-au-Mont-d’Or, près de Lyon, nous faisons dialoguer le papier et les images pour raconter les personnes, les lieux et les métiers.',
  editionProof: 'La double page En tête à tête vient du n° 40. Le reportage habitat sur Piénu vient du n° 39. Ces deux pièces de notre magazine de l’Ouest montrent comment un entretien et une photographie trouvent leur place dans un numéro.',
  advertiserTerritory: 'En décembre 2026, le média présente la diffusion de son titre Ouest chez des commerçants partenaires et dans des points de dépôt. Pour annoncer dans l’Ouest lyonnais ou en Beaujolais, précisez le territoire et la parution recherchés.',
  digitalMethod: 'Un entretien ou un reportage fournit la matière. Nous adaptons les contenus au canal, puis validons avec vous les versions à remettre.',
  selection: 'Quatre parutions de 2026, du dixième anniversaire de l’Ouest au hors-série du Val de Saône.',
  history: 'Le magazine de l’Ouest existe depuis 2016. RODEOH Éditions est établie à Champagne-au-Mont-d’Or, près de Lyon. Les derniers numéros et les points de distribution sont sur le site du média.',
} as const;
