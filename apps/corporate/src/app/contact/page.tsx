import { PageIntro } from '../../components/Interior';
import ContactDemo from '../../components/ContactDemo';
import { pages } from '../../content/site';
import { metadata as pageMetadata } from '../../lib/seo';
import './contact.css';

export const metadata = pageMetadata(pages.contact);

export default function Contact() {
  return (
    <ContactDemo introduction={
      <PageIntro label="Contact" path={pages.contact.path} title="Parlons de votre projet." layout="contact"
        lead="Un magazine à imaginer, une parution publicitaire ou des contenus pour votre activité ? Choisissez votre projet pour voir comment préparer l’échange." />
    } />
  );
}
