import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "A3 Odonto & Estética | Lentes de Contato e Implantes em Montes Claros MG",
  description: "Transforme seu sorriso na Clínica A3 Odonto e Estética em Montes Claros. Lentes de contato de cerâmica, implantes guiados e harmonização orofacial com o Dr. Paulo Egídio Oliveira.",
  keywords: [
    "dentista montes claros",
    "clinica odontologica montes claros",
    "lentes de contato dental montes claros",
    "implante dentario montes claros",
    "harmonizacao facial montes claros",
    "dr paulo egidio oliveira",
    "odontologia estetica montes claros",
    "a3 odonto estetica",
    "lente de dente montes claros"
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://klyondigital.com.br/a3-odonto-estetica",
    title: "A3 Odonto & Estética | Lentes de Contato e Implantes em Montes Claros",
    description: "Referência em odontologia estética de luxo e reabilitação oral avançada em Montes Claros - MG. Tecnologia 3D guiada.",
    siteName: "A3 Odonto & Estética",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function A3Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Schema.org estruturado para Clínicas Odontológicas (Local SEO) */}
      <Script id="schema-a3-dentist" type="application/ld+json" strategy="beforeInteractive">
        {`
          {
            "@context": "https://schema.org",
            "@type": "Dentist",
            "name": "A3 Odonto & Estética",
            "image": "https://klyondigital.com.br/a3-logo.jpg",
            "url": "https://klyondigital.com.br/a3-odonto-estetica",
            "telephone": "+553832123579",
            "priceRange": "$$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Av. Castelar Prates, 341, Letra B",
              "addressLocality": "Montes Claros",
              "addressRegion": "MG",
              "postalCode": "39403-206",
              "addressCountry": "BR"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "-16.755053",
              "longitude": "-43.869032"
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
              ],
              "opens": "08:00",
              "closes": "18:00"
            },
            "sameAs": [
              "https://www.instagram.com/a3odontoestetica"
            ],
            "areaServed": {
              "@type": "AdministrativeArea",
              "name": "Montes Claros"
            },
            "medicalSpecialty": [
              "CosmeticDentistry",
              "Orthodontics",
              "Implantology"
            ]
          }
        `}
      </Script>
      {children}
    </>
  );
}
