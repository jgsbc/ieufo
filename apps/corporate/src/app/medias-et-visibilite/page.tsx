import { ServicePage } from '../../components/Interior';
import { services } from '../../content/site';
import { metadata as pageMetadata } from '../../lib/seo';

const service = services.annonceurs;
export const metadata = pageMetadata({ path: service.slug, title: service.title, description: service.description });

export default function Page() {
  return <ServicePage topic="annonceurs" />;
}
