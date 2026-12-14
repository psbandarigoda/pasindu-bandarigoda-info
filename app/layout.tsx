import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { defaultOgImage } from "@/lib/metadata";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import { siteJsonLd } from "@/lib/structured-data";
import "./globals.css";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

const manrope = Manrope({
    subsets: ["latin"],
    variable: "--font-manrope",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_TITLE,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    openGraph: {
        siteName: SITE_NAME,
        type: "website",
        locale: "en_GB",
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [defaultOgImage],
    },
    twitter: {
        card: "summary_large_image",
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [defaultOgImage.url],
    },
    formatDetection: { telephone: false },
};

export const viewport: Viewport = {
    themeColor: "#f8f5ef",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
            <body>
                <JsonLd data={siteJsonLd()} />
                {children}
            </body>
        </html>
    );
}
