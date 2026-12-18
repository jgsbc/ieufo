import { Closing, IntroPlate, PageIntro } from '../../components/Interior';
import { FolioDetail } from '../../components/Visual';
import { editorial, mediaUrl, pages } from '../../content/site';
import { metadata as pageMetadata } from '../../lib/seo';
import { href } from '../../lib/site-url';

export const metadata = pageMetadata(pages.about);

export default function About() {
  return (
    <>
      <PageIntro label="La maison" path={pages.about.path} title="La maison RODEOH." layout="maison"
        plate={<IntroPlate image="aude" sizes="(max-width: 700px) 91vw, 45vw">Aude dans son atelier · reportage photographique · Audace Studio</IntroPlate>}
        lead="RODEOH Éditions associe direction éditoriale, rédaction, photographie et mise en page. Notre métier consiste à réunir ces contributions autour d’une ligne lisible, qu’il s’agisse d’une publication de territoire ou d’un projet sur mesure." />
      <section className="scene house-work" data-passage data-surface="stone">
        <div className="frame house-work-grid">
          <div className="scene-copy"><p className="kicker">Notre façon d’éditer</p><h2>Du terrain à la page.</h2>
            <p>Le choix d’un angle précède les entretiens et les images. La composition donne ensuite à chaque sujet la place et le rythme dont il a besoin.</p>
            <a className="text-link" href={href('/realisations/#numero-39')}>Voir le travail sur le numéro 39</a>
          </div>
          <FolioDetail name="geste" className="maison-folio" sizes="(max-width: 760px) 72vw, 29vw" />
          <div className="house-credits"><h3>Les crédits du n° 39</h3>
            <p>Au numéro 39, Amélie Clairet et Anne-Cécile Audrerie sont créditées à la direction de publication. Amélie Clairet signe l’entretien. Le portrait source d’Audrey Thirial est crédité à Audace Studio.</p>
          </div>
        </div>
      </section>
      <section className="frame question-section"><h2>La maison et le média</h2>
        <div><p>{editorial.history}</p>
          <a className="text-link" href={mediaUrl}>Découvrir le média <span aria-hidden="true">↗</span></a></div>
      </section>
      <Closing />
    </>
  );
}
