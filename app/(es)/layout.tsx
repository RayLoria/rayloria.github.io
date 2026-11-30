import "../globals.css";
import { fontVars } from "@/components/fonts";
import { buildMetadata, personJsonLd } from "@/components/seo";

export { viewport } from "@/components/seo";
export const metadata = buildMetadata("es");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={fontVars}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd("es")) }} />
        {children}
      </body>
    </html>
  );
}
