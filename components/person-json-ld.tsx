import {
  ARTICLES,
  PERSONAL_EMAIL,
  PERSONAL_NUMBER,
  SOCIAL_LINKS,
} from "@/data/general";

// components/person-json-ld.tsx
export default function PersonJsonLd() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://rangamudunkotuwa.vercel.app"
  ).replace(/\/$/, "");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Ranga Mudunkotuwa",
        description:
          "Portfolio of Ranga Mudunkotuwa, Full-Stack Software Engineer and ICT Tutor in Sri Lanka.",
        publisher: { "@id": `${siteUrl}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: "Ranga Mudunkotuwa | Full-Stack Software Engineer & ICT Tutor",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Ranga Mudunkotuwa",
        alternateName: [
          "DMRB Mudunkotuwa",
          "Ranga Bandara Mudunkotuwa",
          "ranga1729",
        ],
        url: siteUrl,
        image: `${siteUrl}/images/profile.jpg`,
        email: PERSONAL_EMAIL,
        telephone: PERSONAL_NUMBER,
        jobTitle: ["Full-Stack Software Engineer", "ICT Tutor"],
        description:
          "Full-Stack Software Engineer and G.C.E. O/L ICT Tutor in Sri Lanka specializing in ASP.NET Core, React/Next.js, and production AI integrations (RAG, Gemini API, MCP). Teaches ICT for Grades 06-11 in Homagama and Habarakada.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Homagama",
          addressRegion: "Western Province",
          addressCountry: "LK",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "University of Colombo School of Computing",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "University of Moratuwa",
          },
          {
            "@type": "EducationalOrganization",
            name: "Royal College, Colombo 7",
          },
        ],
        worksFor: [
          { "@type": "Organization", name: "FACTn Software" },
          { "@type": "Organization", name: "Calcey Technologies" },
          {
            "@type": "EducationalOrganization",
            name: "Siyes Institute",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Homagama",
              addressCountry: "LK",
            },
          },
          {
            "@type": "EducationalOrganization",
            name: "Thakshila Institute",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Habarakada",
              addressCountry: "LK",
            },
          },
        ],
        knowsAbout: [
          "Information and Communication Technology (ICT)",
          "G.C.E. Ordinary Level (O/L) ICT",
          "ASP.NET Core",
          "C#",
          "Next.js",
          "React",
          "TypeScript",
          "Python",
          "Retrieval-Augmented Generation (RAG)",
          "Google Gemini API",
          "Model Context Protocol (MCP)",
          "PostgreSQL",
          "Microsoft Azure",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "G.C.E. O/L ICT Classes (Grades 06-11)",
          url: `${siteUrl}/class`,
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Course",
                name: "G.C.E. O/L ICT Classes - Siyes Institute (Homagama)",
                description:
                  "Weekly ICT classes for Grades 06 to 11 on Thursdays, Fridays, and Sundays at Siyes Institute, Homagama.",
                provider: {
                  "@type": "EducationalOrganization",
                  name: "Siyes Institute",
                },
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Course",
                name: "G.C.E. O/L ICT Classes - Thakshila Institute (Habarakada)",
                description:
                  "Weekly ICT classes for Grades 06 to 11 on Saturdays at Thakshila Institute, Habarakada. Some grade times are to be finalized.",
                provider: {
                  "@type": "EducationalOrganization",
                  name: "Thakshila Institute",
                },
              },
            },
          ],
        },
        subjectOf: ARTICLES.map((article) => ({
          "@type": "TechArticle",
          headline: article.title,
          description: article.description,
          image: article.coverImage.startsWith("http")
            ? article.coverImage
            : `${siteUrl}${article.coverImage}`,
          url: article.url,
          author: { "@id": `${siteUrl}/#person` },
        })),
        sameAs: SOCIAL_LINKS.map((link) => link.href),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}