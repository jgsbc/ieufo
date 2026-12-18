import { PageIntro } from '../../components/Interior';
import { pages } from '../../content/site';
import { metadata as pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata(pages.privacy);

export default function Privacy() {
  return (
    <>
      <PageIntro label="Confidentialité" path={pages.privacy.path} title="Confidentialité"
        lead="Le parcours de contact fonctionne avec des exemples fictifs dans cette démonstration statique." />
      <section className="frame prose-panel">
        <h2>Simulateur de contact</h2>
        <p>Les exemples sont verrouillés. Votre sélection sert uniquement à afficher le résultat de la simulation dans la page. Aucun message, compte, traceur ni stockage local n’est utilisé par le site.</p>
        <h2>Liens vers le média</h2>
        <p>Les liens vers le média ouvrent des pages externes à cette démonstration. Ces sites appliquent leurs propres règles de confidentialité.</p>
      </section>
    </>
  );
}
