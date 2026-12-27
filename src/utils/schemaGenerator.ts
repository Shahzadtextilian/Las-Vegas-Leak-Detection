import { PageContent, DOMAIN_URL, BRAND_NAME, BUSINESS_ADDRESS, FACEBOOK_URL } from '../data/siteData';
import { BlogPost, getBlogPostUrlPath } from '../data/blogData';

export function generateSchemaForPage(page: PageContent, blogPost?: BlogPost | null) {
  const pageUrl = blogPost
    ? `${DOMAIN_URL}${getBlogPostUrlPath(blogPost)}`
    : `${DOMAIN_URL}${page.urlPath === '/' ? '/' : page.urlPath}`;

  const schemas: any[] = [];

  // 1. Breadcrumbs Schema (Nevada > Clark County > Spring Valley, NV > Page)
  const breadcrumbItems: Array<{ "@type": string; position: number; name: string; item: string }> = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Nevada",
      "item": `${DOMAIN_URL}/`
    }
  ];

  if (blogPost) {
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 2,
      "name": "Blog & Guides",
      "item": `${DOMAIN_URL}/blog/`
    });
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 3,
      "name": blogPost.title,
      "item": pageUrl
    });
  } else if (page.slug === "") {
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 2,
      "name": "Clark County",
      "item": `${DOMAIN_URL}/#spring-valley-areas`
    });
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 3,
      "name": "Spring Valley, NV",
      "item": `${DOMAIN_URL}/spring-valley-center/`
    });
  } else if (page.type === "location") {
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 2,
      "name": "Spring Valley, NV",
      "item": `${DOMAIN_URL}/`
    });
    if (page.slug !== "spring-valley-center") {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 3,
        "name": page.navTitle,
        "item": pageUrl
      });
    }
  } else {
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 2,
      "name": "Spring Valley, NV",
      "item": `${DOMAIN_URL}/`
    });
    breadcrumbItems.push({
      "@type": "ListItem",
      "position": 3,
      "name": page.name,
      "item": pageUrl
    });
  }

  schemas.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbItems
  });

  // 2. Base Plumber / LocalBusiness Schema targeting Spring Valley & Las Vegas, Nevada
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["Plumber", "LocalBusiness"],
    "@id": `${DOMAIN_URL}/#organization`,
    "name": BRAND_NAME,
    "alternateName": [
      "Spring Valley Leak Detection",
      "Spring Valley Water, Slab & Gas Leak Specialists"
    ],
    "url": `${DOMAIN_URL}/`,
    "logo": `${DOMAIN_URL}/assets/aistudio/Spring_Valley_Leak_Detection_Logo_2bb06c60.png`,
    "image": `${DOMAIN_URL}/images/hero_emergency_plumbing_1791566119640.webp`,
    "telephone": BUSINESS_ADDRESS.telephone,
    "priceRange": "$$",
    "sameAs": [
      FACEBOOK_URL,
      "https://en.wikipedia.org/wiki/Spring_Valley,_Nevada",
      "https://www.google.com/maps/place/6990+Berkshire+Pl,+Las+Vegas,+NV+89147"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BUSINESS_ADDRESS.streetAddress,
      "addressLocality": BUSINESS_ADDRESS.addressLocality,
      "addressRegion": BUSINESS_ADDRESS.addressRegion,
      "postalCode": BUSINESS_ADDRESS.postalCode,
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 36.106286,
      "longitude": -115.244768
    },
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 36.106286,
        "longitude": -115.244768
      },
      "geoRadius": "25000"
    },
    "description": "24/7 non-invasive water, gas, slab, underground main, and swimming pool leak detection in Spring Valley, Nevada (89147)—serving Spring Valley Core, The Lakes, Spanish Trail, Summerlin South, Rhodes Ranch, Northwest Las Vegas, Centennial Hills, Paradise, and Downtown Las Vegas.",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["#hero-headline", "#direct-answer-summary", ".speakable-answer"]
    },
    "areaServed": [
      { "@type": "Place", "name": "Spring Valley", "sameAs": "https://en.wikipedia.org/wiki/Spring_Valley,_Nevada" },
      { "@type": "City", "name": "Las Vegas", "sameAs": "https://en.wikipedia.org/wiki/Las_Vegas" },
      { "@type": "Place", "name": "The Lakes & Peccole Ranch" },
      { "@type": "Place", "name": "Spanish Trail Estates" },
      { "@type": "Place", "name": "Summerlin South & Rhodes Ranch" },
      { "@type": "Place", "name": "Northwest Las Vegas, Centennial Hills, Paradise & Downtown Las Vegas" },
      { "@type": "GeoShape", "postalCode": "89147" },
      { "@type": "GeoShape", "postalCode": "89103" },
      { "@type": "GeoShape", "postalCode": "89117" },
      { "@type": "GeoShape", "postalCode": "89113" },
      { "@type": "GeoShape", "postalCode": "89148" },
      { "@type": "GeoShape", "postalCode": "89135" },
      { "@type": "GeoShape", "postalCode": "89129" },
      { "@type": "GeoShape", "postalCode": "89131" },
      { "@type": "GeoShape", "postalCode": "89119" },
      { "@type": "GeoShape", "postalCode": "89123" },
      { "@type": "GeoShape", "postalCode": "89101" }
    ],
    "knowsAbout": [
      "Non-Invasive Electronic Water Leak Detection",
      "Post-Tension Concrete Slab Leak Diagnostics",
      "Overhead PEX-A Slab Re-Routing",
      "Desert Caliche Soil Underground Pipe Stress",
      "Spring Valley & Las Vegas PRV Static Water Pressure Diagnostics",
      "Combustible Natural Gas Leak Sniffing (Southwest Gas Standards)",
      "Southwest Gas Red-Tag Clearance & Manometer Testing",
      "Swimming Pool Hydrophone & Dye Leak Testing",
      "Las Vegas Valley Water District (LVVWD) Leak Credit Documentation",
      "Nevada State Contractors Board (NSCB) Compliance"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Spring Valley Leak Detection & Repair Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Water Leak Detection & Repair in Spring Valley, NV",
            "url": `${DOMAIN_URL}/water-leak-detection/`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Slab Leak Detection & Foundation Repair in Spring Valley, NV",
            "url": `${DOMAIN_URL}/slab-leak-detection/`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Swimming Pool Leak Detection in Spring Valley, NV",
            "url": `${DOMAIN_URL}/pool-leak-detection/`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Combustible Gas Leak Detection & Shutoff in Spring Valley, NV",
            "url": `${DOMAIN_URL}/gas-leak-detection/`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Underground Main & Irrigation Leak Detection in Spring Valley, NV",
            "url": `${DOMAIN_URL}/underground-leak-detection/`
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "24/7 Emergency Leak Repair Dispatch in Spring Valley, NV",
            "url": `${DOMAIN_URL}/emergency-leak-repair/`
          }
        }
      ]
    },
    "paymentAccepted": "Cash, Credit Card, Debit Card, Visa, Mastercard, American Express, Discover, Insurance Claims, Check",
    "currenciesAccepted": "USD",
    "hasMap": "https://www.google.com/maps/place/6990+Berkshire+Pl,+Las+Vegas,+NV+89147",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    ]
  };
  schemas.push(localBusinessSchema);

  // 3. Blog Post / TechArticle Schema
  if (blogPost) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": blogPost.h1 || blogPost.title,
      "name": blogPost.metaTitle || blogPost.title,
      "description": blogPost.metaDescription || blogPost.excerpt,
      "image": blogPost.featuredImage ? `${DOMAIN_URL}${blogPost.featuredImage}` : `${DOMAIN_URL}/images/hero_emergency_plumbing_1791566119640.webp`,
      "datePublished": blogPost.slug === 'hidden-wall-ceiling-water-heater-leaks-spring-valley'
        ? "2026-12-27T08:00:00-08:00"
        : blogPost.slug === 'southwest-gas-meter-red-tag-pressure-test-las-vegas'
        ? "2026-11-25T08:00:00-08:00"
        : blogPost.slug === 'post-tension-slab-leak-repair-las-vegas-pex-reroute'
        ? "2026-11-24T08:00:00-08:00"
        : blogPost.slug === 'pool-irrigation-leak-detection-spring-valley'
        ? "2026-11-18T08:00:00-08:00"
        : blogPost.slug === 'spring-valley-leak-detection-guide'
        ? "2026-11-05T07:00:00-08:00"
        : blogPost.slug === 'how-to-get-lvvwd-leak-credit-water-bill'
        ? "2026-10-19T08:00:00-07:00"
        : blogPost.slug === 'signs-of-slab-leak-in-las-vegas-homes'
        ? "2026-10-08T08:00:00-07:00"
        : blogPost.slug === 'how-swimming-pool-bucket-test-works'
        ? "2026-10-05T08:00:00-07:00"
        : blogPost.slug === 'what-to-do-when-you-smell-gas'
        ? "2026-10-01T08:00:00-07:00"
        : blogPost.slug === 'desert-caliche-soil-pipe-damage'
        ? "2026-09-26T08:00:00-07:00"
        : "2026-09-20T08:00:00-07:00",
      "dateModified": blogPost.slug === 'hidden-wall-ceiling-water-heater-leaks-spring-valley'
        ? "2026-12-27T08:00:00-08:00"
        : "2026-12-10T08:00:00-08:00",
      "author": {
        "@type": "Organization",
        "name": blogPost.author,
        "url": `${DOMAIN_URL}/about/`
      },
      "publisher": {
        "@type": "Organization",
        "name": BRAND_NAME,
        "logo": {
          "@type": "ImageObject",
          "url": `${DOMAIN_URL}/assets/aistudio/Spring_Valley_Leak_Detection_Logo_2bb06c60.png`
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": pageUrl
      },
      "keywords": blogPost.tags.join(', ')
    });
  }
  // 4. Page-Specific Schema for Standard Pages
  else if (page.type === 'home' || page.type === 'service') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": page.h1,
      "serviceType": page.name,
      "provider": {
        "@type": "Plumber",
        "name": BRAND_NAME,
        "telephone": BUSINESS_ADDRESS.telephone,
        "url": `${DOMAIN_URL}/`,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": BUSINESS_ADDRESS.streetAddress,
          "addressLocality": BUSINESS_ADDRESS.addressLocality,
          "addressRegion": BUSINESS_ADDRESS.addressRegion,
          "postalCode": BUSINESS_ADDRESS.postalCode,
          "addressCountry": "US"
        }
      },
      "areaServed": {
        "@type": "Place",
        "name": "Spring Valley",
        "sameAs": "https://en.wikipedia.org/wiki/Spring_Valley,_Nevada"
      },
      "description": page.metaDescription,
      "url": pageUrl
    });
  } else if (page.type === 'location') {
    const areaName = page.slug === 'las-vegas'
      ? `Northwest Las Vegas, Nevada`
      : `${page.navTitle}, Las Vegas, Nevada`;

    schemas.push({
      "@context": "https://schema.org",
      "@type": "Plumber",
      "name": `${BRAND_NAME} - ${page.navTitle}`,
      "telephone": BUSINESS_ADDRESS.telephone,
      "url": pageUrl,
      "description": page.metaDescription,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": BUSINESS_ADDRESS.streetAddress,
        "addressLocality": BUSINESS_ADDRESS.addressLocality,
        "addressRegion": BUSINESS_ADDRESS.addressRegion,
        "postalCode": BUSINESS_ADDRESS.postalCode,
        "addressCountry": "US"
      },
      "areaServed": {
        "@type": "Place",
        "name": areaName
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    });
  } else if (page.slug === 'privacy-policy') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": page.metaTitle,
      "description": page.metaDescription,
      "url": pageUrl,
      "mainEntity": {
        "@id": `${DOMAIN_URL}/#organization`
      }
    });
  } else if (page.type === 'about') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": page.metaTitle,
      "description": page.metaDescription,
      "url": pageUrl,
      "mainEntity": {
        "@id": `${DOMAIN_URL}/#organization`
      }
    });
  } else if (page.type === 'contact') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": page.metaTitle,
      "description": page.metaDescription,
      "url": pageUrl,
      "mainEntity": {
        "@id": `${DOMAIN_URL}/#organization`
      }
    });
  }

  // 5. FAQPage Schema
  const faqsToUse = (blogPost && blogPost.content.faqs && blogPost.content.faqs.length > 0)
    ? blogPost.content.faqs
    : (page.faqs && page.faqs.length > 0 ? page.faqs : null);

  if (faqsToUse && faqsToUse.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqsToUse.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    });
  }

  return schemas;
}
