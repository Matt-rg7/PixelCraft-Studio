import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  name?: string;
  type?: string;
  keywords?: string[];
  image?: string;
}

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  canonical,
  name = 'PixelCraft Studio',
  type = 'website',
  keywords = [],
  image
}) => {
  const siteUrl = window.location.origin;
  const currentUrl = canonical || window.location.href;
  const defaultImage = image || `${siteUrl}/favicon.svg`; // Fallback image

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": name,
    "image": defaultImage,
    "description": description,
    "url": siteUrl,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "CO" // Assuming Colombia based on context, can be adjusted
    },
    "priceRange": "$$"
  };

  return (
    <Helmet>
      {/* Standard metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:site_name" content={name} />
      <meta property="og:image" content={defaultImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={defaultImage} />

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  );
};

export default SEO;
