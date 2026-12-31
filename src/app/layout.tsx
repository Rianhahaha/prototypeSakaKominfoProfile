import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "./_components/header";

const SITE_URL = "https://sakakominfosleman.or.id";
const SITE_NAME = "Saka Kominfo Sleman";
const SITE_TITLE =
  "Saka Kominfo Sleman | Satuan Karya Pramuka Diskominfo Sleman";
const SITE_DESCRIPTION =
  "Saka Kominfo Sleman adalah Satuan Karya Pramuka di bawah binaan Dinas Komunikasi dan Informatika Kabupaten Sleman. Ikhlas Bakti Bina Mandiri Pandu Bumi dengan Informasi.";
const SITE_IMAGE = {
  url: "/logo.png",
  width: 346,
  height: 329,
  alt: "Logo Saka Kominfo Sleman",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
        width: 346,
        height: 329,
      },
      description: SITE_DESCRIPTION,
      email: "sakakominfosleman@gmail.com",
      foundingDate: "2019",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sleman",
        addressRegion: "Daerah Istimewa Yogyakarta",
        addressCountry: "ID",
      },
      sameAs: [
        "https://berita.sakakominfosleman.or.id/",
        "https://www.instagram.com/sakakominfosleman/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "id-ID",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#navigation`,
      name: "Menu Utama Saka Kominfo Sleman",
      itemListElement: [
        {
          "@type": "SiteNavigationElement",
          position: 1,
          name: "Home",
          description: "Beranda resmi Saka Kominfo Sleman",
          url: `${SITE_URL}/`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 2,
          name: "Tentang Kami",
          description: "Profil dan sejarah Saka Kominfo Sleman",
          url: `${SITE_URL}/#tentang`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 3,
          name: "Krida",
          description: "Krida Multimedia, Telematika, dan Kehumasan",
          url: `${SITE_URL}/#krida`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 4,
          name: "Kabar Terbaru",
          description: "Berita dan publikasi kegiatan Saka Kominfo Sleman",
          url: `${SITE_URL}/#berita`,
        },
        {
          "@type": "SiteNavigationElement",
          position: 5,
          name: "Portal Berita",
          description: "Situs berita resmi Saka Kominfo Sleman",
          url: "https://berita.sakakominfosleman.or.id/",
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Saka Kominfo Sleman",
    "Satuan Karya Pramuka",
    "Saka Kominfo",
    "Pramuka Sleman",
    "Diskominfo Sleman",
    "Gerakan Pramuka",
    "Krida Multimedia",
    "Krida Telematika",
    "Krida Kehumasan",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "organization",
  alternates: {
    canonical: "/",
    languages: {
      id: "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_IMAGE],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  ...(process.env.NEXT_PUBLIC_ADSENSE_CLIENT
    ? {
        other: {
          "google-adsense-account": process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#01050b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased font-Neon" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
