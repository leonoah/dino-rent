import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

const DEFAULT_TITLE = 'DinoRental — Prehistoric Experiences for Every Occasion';
const DEFAULT_DESCRIPTION =
  'Rent amazing dinosaurs for your events! Corporate parties, birthdays, festivals and film productions. Professional handlers, safety guaranteed.';

export function SEOHead({ title, description, image, url }: SEOHeadProps) {
  const fullTitle = title ? `${title} | DinoRental` : DEFAULT_TITLE;
  const metaDesc = description || DEFAULT_DESCRIPTION;
  const metaImage = image || 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={metaImage} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={metaImage} />
    </Helmet>
  );
}
