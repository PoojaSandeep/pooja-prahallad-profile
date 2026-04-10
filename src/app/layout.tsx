import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pooja Prahallad | Senior SQA Analyst Portfolio",
  description:
    "Interactive portfolio of Pooja Prahallad — Senior SQA Analyst with 9+ years of experience across Banking, Insurance, and Telecom, specializing in API and functional testing.",
  keywords: [
    "Pooja Prahallad",
    "SQA Analyst",
    "Senior QA Engineer",
    "Banking QA",
    "API Testing",
    "Postman",
    "Selenium",
    "Charlotte NC",
    "Software Quality Assurance",
  ],
  authors: [{ name: "Pooja Prahallad" }],
  openGraph: {
    title: "Pooja Prahallad | SQA Portfolio",
    description:
      "9+ years of SQA excellence specializing in API validation, automation, and SQL data integrity.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pooja Prahallad | SQA Portfolio",
    description:
      "9+ years of SQA excellence specializing in API validation, automation, and SQL data integrity.",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
