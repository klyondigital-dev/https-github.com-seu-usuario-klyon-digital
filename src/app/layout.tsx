import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/components/ThemeContext";
import "./globals.css";
import { CIDADES } from "@/lib/localPages";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://klyondigital.com.br"),
  applicationName: "Klyon Digital",
  title: "Klyon Digital | Agência de Marketing Digital em Montes Claros (MG)",
  description: "Agência de marketing digital em Montes Claros (MG): tráfego pago, criação de sites, Google Meu Negócio, redes sociais e automações para empresas do Norte de Minas.",
  keywords: ["agência de marketing digital Montes Claros", "criação de sites Montes Claros", "tráfego pago", "gestão de tráfego", "SEO", "Google Meu Negócio", "landing pages", "social media", "automação de WhatsApp", "marketing para clínicas", "marketing jurídico", "Klyon Digital"],
  authors: [{ name: "Klyon Digital" }],
  creator: "Klyon Digital",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://klyondigital.com.br",
    title: "Klyon Digital | Marketing de Alta Performance",
    description: "Transformamos Tecnologia e Tráfego em Escala Absoluta para sua empresa.",
    siteName: "Klyon Digital",
    images: [{ url: "/og-klyon.png", width: 1200, height: 630, alt: "Klyon Digital" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Klyon Digital | Aceleradora de Resultados",
    description: "Tráfego pago, Social Media, Sites e Automações com foco em conversão.",
    images: ["/og-klyon.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  // Verificação de propriedade no Google Search Console (não remover)
  verification: {
    google: "7nvGOOGwf9QHrLiDDHUGpEFIrXydvY_zWccXKrMw9EY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${space.variable} ${inter.variable} antialiased`}
    >
      <body className="bg-primary font-sans text-text-main">
        {/* Google Analytics & Meta Pixel - Loaded only in Production and with lazyOnload to avoid blocking page rendering/HMR in dev */}
        {process.env.NODE_ENV === "production" && (
          <>
            {/* Google Analytics */}
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-5NK3M9NRV1"
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-5NK3M9NRV1');
              `}
            </Script>

            {/* Meta Pixel Code (TEMPORARILY COMMENTED OUT FOR PERFORMANCE TESTING) */}
            {/*
            <Script id="meta-pixel" strategy="lazyOnload">
              {\`
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '1528893535543889');
                fbq('track', 'PageView');
              \`}
            </Script>
            <noscript>
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                src="https://www.facebook.com/tr?id=1528893535543889&ev=PageView&noscript=1"
                alt=""
              />
            </noscript>
            */}
          </>
        )}
        {/* Schema.org / SEO Estruturado */}
        <script id="schema-local-business" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MarketingAgency",
            "name": "Klyon Digital",
            "url": "https://klyondigital.com.br",
            "logo": "https://klyondigital.com.br/logo-klyon.png",
            "image": "https://klyondigital.com.br/og-klyon.png",
            "telephone": [
              "+5538991568703",
              "+5538997368504"
            ],
            "email": "klyondigital@gmail.com",
            "description": "Agência de marketing digital de Montes Claros (MG) especializada em tráfego pago, criação de sites, landing pages, Google Meu Negócio, redes sociais e automações de vendas.",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "BR",
              "addressLocality": "Montes Claros",
              "addressRegion": "MG"
            },
            "areaServed": [
              ...CIDADES.map((c) => ({ "@type": "City", "name": `${c}, MG` })),
              { "@type": "Country", "name": "Brazil" }
            ],
            "knowsAbout": [
              "Tráfego Pago",
              "Gestão de Anúncios",
              "Google Ads",
              "Meta Ads",
              "Criação de Sites",
              "Landing Pages",
              "Social Media",
              "Marketing Digital",
              "Automação de Vendas",
              "SEO",
              "Google Meu Negócio",
              "Marketing jurídico",
              "Marketing para clínicas"
            ],
            "sameAs": [
              "https://www.instagram.com/klyondigital"
            ],
            "priceRange": "$$$",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Serviços Klyon Digital",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Gestão de Tráfego Pago"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Criação de Landing Pages e Sites"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Automações e CRM"
                  }
                }
                ,{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SEO e otimização para o Google" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Google Meu Negócio e SEO local" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Gestão de redes sociais" } }
              ]
            }
          }) }} />
        {/* Nome do site e logo nos resultados do Google */}
        <script id="schema-website" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Klyon Digital",
            "alternateName": "Klyon",
            "url": "https://klyondigital.com.br/"
          }) }} />
        <script id="schema-organization" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Klyon Digital",
            "url": "https://klyondigital.com.br",
            "logo": "https://klyondigital.com.br/logo-klyon.png",
            "sameAs": [
              "https://www.instagram.com/klyondigital"
            ]
          }) }} />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
