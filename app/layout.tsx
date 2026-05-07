import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EtsySpy – Track Competitor Keywords & Pricing on Etsy",
  description: "Monitor competitor Etsy listings for keyword changes, price updates, and ranking movements to inform your pricing and SEO strategy."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="607f7231-0ca9-4bb8-b330-4544cdef8e7d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
