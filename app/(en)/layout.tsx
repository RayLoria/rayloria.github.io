import "../globals.css";
import { fontVars } from "@/components/fonts";
import { buildMetadata, personJsonLd } from "@/components/seo";

export { viewport } from "@/components/seo";
export const metadata = buildMetadata("en");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd("en")) }} />
        {children}
      </body>
    </html>
  );
}
