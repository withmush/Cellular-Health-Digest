export const runtime = 'edge';

import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Invisible 'Rust' Aging Your Body | Cellular Health Digest",
  description:
    "Combat oxidative stress and cellular aging with nature's potent 10-mushroom antioxidant protocol for optimal cellular health and longevity.",
  keywords:
    "oxidative stress, free radicals, anti-aging mushrooms, beta-glucans, lion's mane, reishi, chaga, turkey tail, cordyceps, maitake, immune support, ORAC antioxidants",
  openGraph: {
    title: "The Invisible 'Rust' Aging Your Body | Cellular Health Digest",
    description:
      "Combat oxidative stress and cellular aging with nature's potent 10-mushroom antioxidant protocol for optimal cellular health and longevity.",
    type: "article",
    siteName: "Cellular Health Digest",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Invisible 'Rust' Aging Your Body | Cellular Health Digest",
    description:
      "Combat oxidative stress and cellular aging with nature's potent 10-mushroom antioxidant protocol for optimal cellular health and longevity.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "The Invisible 'Rust' Aging Your Body (And Nature's Most Potent Antioxidant Protocol to Fight It).",
      description:
        "An in-depth look at how oxidative stress and chronic inflammation silently accelerate aging — and how a 10-mushroom beta-glucan protocol provides a powerful cellular defense.",
      author: {
        "@type": "Organization",
        name: "Cellular Health Digest",
      },
      publisher: {
        "@type": "Organization",
        name: "Cellular Health Digest",
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://cellularhealthdigest.com/",
      },
      articleSection: "Longevity & Immunity Science",
      keywords:
        "oxidative stress, antioxidants, mushroom supplements, beta-glucans, anti-aging, immune modulation",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How to combat free radicals naturally?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The most effective natural approach to combating free radicals combines high-ORAC antioxidant foods and targeted mushroom supplementation. Functional mushrooms like Chaga, Reishi, and Turkey Tail contain extraordinarily high concentrations of superoxide dismutase (SOD), ergothioneine, and polysaccharide-bound antioxidants that neutralize reactive oxygen species (ROS) far more efficiently than standard vitamin C or E supplements. A daily regimen incorporating a full-spectrum 10-mushroom complex provides multi-pathway free radical scavenging that isolated compounds simply cannot replicate.",
          },
        },
        {
          "@type": "Question",
          name: "What is the best supplement for fast immunity?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For rapid immune support, high-molecular-weight Beta-1,3/1,6-D-Glucans derived from medicinal mushrooms are the most evidence-supported compounds. They activate Toll-like receptors (TLRs) and Dectin-1 receptors on macrophages and NK cells within hours of ingestion, triggering an upstream immune cascade. A liquid tincture format delivers these bioactive compounds directly into the bloodstream via sublingual absorption, making it significantly faster-acting than capsules or powders that must clear the digestive tract first.",
          },
        },
        {
          "@type": "Question",
          name: "Do anti-aging mushroom supplements work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The science is compelling. Medicinal mushrooms contain a unique class of bioactive compounds — including high-molecular-weight beta-glucans, triterpenes, ergosterols, and cordycepin — that directly address the root biological mechanisms of aging: oxidative stress, chronic low-grade inflammation (inflammaging), mitochondrial dysfunction, and declining immune surveillance. Multiple peer-reviewed studies show that compounds in Lion's Mane stimulate Nerve Growth Factor (NGF), Reishi triterpenes modulate inflammatory cytokines, and Chaga's ORAC score is among the highest of any natural substance tested. While no supplement 'reverses' aging, this class of compounds is the most rigorously studied for cellular longevity support.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white antialiased">{children}</body>
    </html>
  );
}
