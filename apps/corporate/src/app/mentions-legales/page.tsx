import { PageIntro } from '../../components/Interior';
import { pages, publisher } from '../../content/site';
import { metadata as pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(pages.legal);

export default function Legal() {
  return (
    <>
      <PageIntro label="Mentions légales" path={pages.legal.path} title="Mentions légales"
        lead="Cette version locale de RODEOH Éditions est réservée à la revue du site." />
      <section className="frame prose-panel">
        <h2>Édition et crédits</h2>
        <p>La vitrine est éditée par RODEOH Éditions. Le portrait et la fresque d’Audrey Thirial proviennent du numéro 39 d’<em>Il était une fois dans l’Ouest</em>, paru en juin 2026. Entretien d’Amélie Clairet, photographies d’Audace Studio. Les autres photographies et extraits sont crédités dans les légendes des pages qui les présentent.</p>
        <p>La société {publisher.legalName} est immatriculée sous le SIREN 942 247 529 et a son siège à {publisher.city}. <a href={publisher.registry}>Consulter la fiche de la société</a>.</p>
        <h2>Version locale</h2>
        <p>Les mentions d’hébergement, de responsabilité et de contact seront complétées avant une éventuelle ouverture du site.</p>
      </section>
    </>
  );
}
