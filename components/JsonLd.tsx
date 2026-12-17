import { faqs } from "@/lib/faq";

const SITE = "https://calmiro.in";

// TODO: fill these in, then keep them identical on LinkedIn, Google Business Profile and directories.
const JOB_TITLE = "Psychologist"; // pick ONE title that matches your qualification and use it everywhere
const CREDENTIALS: string[] = []; // e.g. "M.Sc. Clinical Psychology, <University>", "RCI Reg. No. <number>"
const SAME_AS: string[] = []; // e.g. LinkedIn, Google Business Profile, Practo, TherapyRoute, Instagram URLs

const KNOWS_ABOUT = [
  "Anxiety", "Depression", "Stress", "Overthinking", "Low mood", "Self-worth", "Self-doubt", "Relationships",
  "Couples counselling", "Performance anxiety", "Emotional regulation", "Burnout", "Social anxiety",
  "Career and life confusion", "Life transitions", "Adjustment issues", "LGBTQ+ friendly therapy",
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#practice`,
      name: "Calmiro",
      url: SITE,
      logo: `${SITE}/images/new-logo_bg.png`,
      image: `${SITE}/opengraph-image`,
      description:
        "Online therapy and counselling in India with psychologist Bhumika MU. Private, one-on-one video sessions of 45–50 minutes for anxiety, depression, stress, burnout and relationships. Queer and LGBTQ+ friendly. Couple and relationship counselling on request.",
      email: "calmiroin@gmail.com",
      telephone: "+918317434946",
      areaServed: { "@type": "Country", name: "India" },
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      availableLanguage: "English",
      founder: { "@id": `${SITE}/#bhumika` },
      employee: { "@id": `${SITE}/#bhumika` },
      serviceType: [
        "Online Therapy", "Online Counselling", "Online Psychologist Consultation",
        "Mental Health Counselling", "Couple and Relationship Counselling",
      ],
      knowsAbout: KNOWS_ABOUT,
      ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#bhumika`,
      name: "Bhumika MU",
      jobTitle: JOB_TITLE,
      description: "Psychologist offering online therapy and counselling across India.",
      knowsAbout: KNOWS_ABOUT,
      url: `${SITE}/#about`,
      worksFor: { "@id": `${SITE}/#practice` },
      ...(CREDENTIALS.length > 0 && {
        hasCredential: CREDENTIALS.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c })),
      }),
      ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),
    },
    {
      "@type": "Service",
      "@id": `${SITE}/#individual-therapy`,
      name: "Online Individual Therapy",
      serviceType: "Mental Health Counselling",
      description:
        "One-on-one therapy over a secure video call, 45–50 minutes per session, for anxiety, stress, overthinking, low mood, burnout, self-worth, relationships and life transitions.",
      provider: { "@id": `${SITE}/#practice` },
      areaServed: { "@type": "Country", name: "India" },
      url: `${SITE}/#sessions`,
    },
    {
      "@type": "Service",
      "@id": `${SITE}/#couples-counselling`,
      name: "Couple and Relationship Counselling",
      serviceType: "Relationship Counselling",
      description:
        "Joint online sessions for partners or people close to each other who are navigating relational difficulties. Available on request.",
      provider: { "@id": `${SITE}/#practice` },
      areaServed: { "@type": "Country", name: "India" },
      url: `${SITE}/#sessions`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Calmiro",
      publisher: { "@id": `${SITE}/#practice` },
      inLanguage: "en-IN",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
