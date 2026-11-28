import { Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata = {
  // doména odvozená z firemních e-mailů – případně upravit
  metadataBase: new URL("https://www.jltproservice.cz"),
  title: "JLT ProService – úklid domácností, čištění interiéru aut, tepování koberců a sedaček",
  description:
    "Úklid a čištění z Nového Strašecí. Úklid domácností od 260 Kč/h, čištění interiéru auta od 1 300 Kč, tepování koberců, sedaček a čalounění. Volejte +420 724 826 601.",
  openGraph: {
    title: "JLT ProService – úklidová firma",
    description: "Úklid domácností, čištění interiéru aut, tepování koberců a sedaček. Ceny vidíte předem.",
    type: "website",
    locale: "cs_CZ",
    images: ["/img/uvod.jpg"],
  },
};

export const viewport = {
  themeColor: "#FFFFFF",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "JLT ProService s.r.o.",
  description: "Úklid domácností, mytí oken, úklid po rekonstrukci, čištění interiéru aut, tepování koberců a sedaček.",
  telephone: "+420724826601",
  email: "jitka.urbanova@jltproservice.cz",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lidická 749",
    postalCode: "271 01",
    addressLocality: "Nové Strašecí",
    addressCountry: "CZ",
  },
  priceRange: "60–3 500 Kč",
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs" className={jost.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
