import type { Metadata } from "next";
import LocalLanding from "@/components/LocalLanding";
import { getLocalPage, SITE } from "@/lib/localPages";

const page = getLocalPage("gestao-de-redes-sociais-montes-claros");

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `${SITE}/${page.slug}/` },
  openGraph: {
    title: page.title,
    description: page.description,
    url: `${SITE}/${page.slug}/`,
    type: "website",
    locale: "pt_BR",
    siteName: "Klyon Digital",
    images: [{ url: "/og-klyon.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <LocalLanding page={page} />;
}
