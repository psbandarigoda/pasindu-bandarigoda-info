import type { Metadata } from "next";
import { PROFILE_IMAGE_URL, SITE_NAME, absoluteUrl } from "./site";

export const defaultOgImage = {
    url: PROFILE_IMAGE_URL,
    width: 1200,
    height: 1200,
    alt: "Pasindu Bandarigoda, Technology Strategy Advisor",
};

type PageMetadataInput = {
    title: string;
    description: string;
    path: string;
    absoluteTitle?: boolean;
    type?: "website" | "article";
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    tags?: string[];
};

export function pageMetadata({
    title,
    description,
    path,
    absoluteTitle = false,
    type = "website",
    publishedTime,
    modifiedTime,
    section,
    tags,
}: PageMetadataInput): Metadata {
    const url = absoluteUrl(path);
    const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type,
            url,
            title: fullTitle,
            description,
            siteName: SITE_NAME,
            locale: "en_GB",
            images: [defaultOgImage],
            ...(type === "article"
                ? { publishedTime, modifiedTime, section, tags, authors: [SITE_NAME] }
                : {}),
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [defaultOgImage.url],
        },
    };
}
