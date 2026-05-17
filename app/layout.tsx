import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ActiveCare Physiotherapy | Back Pain, Sports Injury, Knee Pain | Ahmedabad",
  description:
    "Expert physiotherapy for back pain, knee pain, sports injuries & post-surgery rehab. BPT MPT qualified therapists. Home visits available. Book now.",
  keywords:
    "physiotherapy Ahmedabad, back pain treatment Gujarat, sports injury rehab, knee pain physiotherapy, post surgery rehabilitation, home physiotherapy visit",
  openGraph: {
    title: "ActiveCare Physiotherapy | Back Pain, Sports Injury, Knee Pain | Ahmedabad",
    description:
      "Expert physiotherapy for back pain, knee pain, sports injuries & post-surgery rehab. BPT MPT qualified therapists. Home visits available.",
    type: "website",
    locale: "en_IN",
  },
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Ahmedabad",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
