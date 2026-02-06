import { RouterProvider } from 'react-router';
import { router } from './routes';
import { Helmet } from 'react-helmet';

export default function App() {
  return (
    <>
      <Helmet>
        <title>VERDELIFE - 100% Natural Wellness Products Made in Malaysia | Oil Pulling</title>
        <meta name="description" content="VERDELIFE offers premium 100% natural, vegan wellness products proudly made in Malaysia. Discover our Oil Pulling Oral Pure Oil with pure coconut oil, peppermint, and clove. Zero chemicals, ethical production, sustainable practices." />
        <meta name="keywords" content="natural wellness, oil pulling, made in malaysia, vegan, zero chemicals, coconut oil, oral care, natural products, VERDELIFE, peppermint oil, clove oil, ayurvedic, holistic health, melaka malaysia, natural oral care, chemical-free, sustainable wellness" />
        <meta name="author" content="VERDELIFE - Verde Life Fit Solutions" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.verdelife.fit/" />
        <meta property="og:title" content="VERDELIFE - 100% Natural Wellness Products Made in Malaysia" />
        <meta property="og:description" content="Experience the power of nature with VERDELIFE's 100% natural, vegan wellness products. Oil Pulling Oral Pure Oil with pure coconut oil, peppermint & clove. Made in Malaysia." />
        <meta property="og:site_name" content="VERDELIFE" />
        <meta property="og:locale" content="en_MY" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://www.verdelife.fit/" />
        <meta name="twitter:title" content="VERDELIFE - 100% Natural Wellness Products Made in Malaysia" />
        <meta name="twitter:description" content="Premium natural wellness products. Oil pulling with pure coconut oil, peppermint & clove. 100% natural, vegan, made in Malaysia." />
        
        {/* Favicon */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        
        {/* Structured Data for SEO */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "VERDELIFE",
            "legalName": "VERDE LIFE FIT SOLUTIONS",
            "url": "https://www.verdelife.fit",
            "logo": "https://www.verdelife.fit/favicon.svg",
            "description": "100% natural wellness products made in Malaysia",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Melaka",
              "addressCountry": "MY"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+60-11-7255-2201",
              "contactType": "Customer Service",
              "availableLanguage": ["English", "Malay"]
            },
            "sameAs": [
              "https://www.verdelife.fit"
            ]
          })}
        </script>
      </Helmet>
      <RouterProvider router={router} />
    </>
  );
}