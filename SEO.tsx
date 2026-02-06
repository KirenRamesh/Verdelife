import { Helmet } from 'react-helmet';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
}

export function SEO({ title, description, path, keywords }: SEOProps) {
  const fullTitle = `${title} | VERDELIFE`;
  const url = `https://www.verdelife.fit${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <link rel="canonical" href={url} />
    </Helmet>
  );
}
