import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Sidhant Kumar — Full-stack developer | Sidcore";
const description =
  "Explore Sidhant Kumar’s developer tools and simulations. Trace a click with CodeAutopsy, generate SQL test data with MockMorph and reroute a delivery in FleetSync.";
const url = "https://sidcore.in/";
const image = {
  url: "/sidcore-share.jpg",
  width: 1200,
  height: 630,
  alt: "Sidhant Kumar, full-stack developer, beside a miniature computer worktable",
};

export const viewport: Viewport = { themeColor: "#f3ede5" };
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  alternates: { canonical: url },
  authors: [{ name: "Sidhant Kumar" }],
  icons: { apple: "/apple-touch-icon.png" },
  openGraph: {
    title,
    description,
    url,
    siteName: "Sidcore",
    type: "profile",
    firstName: "Sidhant",
    lastName: "Kumar",
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url,
  mainEntity: {
    "@type": "Person",
    name: "Sidhant Kumar",
    jobTitle: "Full-stack developer",
    url,
    sameAs: [
      "https://github.com/Sidhant0707",
      "https://linkedin.com/in/sidhant07",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/700Bold.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
