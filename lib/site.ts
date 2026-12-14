export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pasindubandarigoda.com").replace(/\/$/, "");

export const SITE_NAME = "Pasindu Bandarigoda";
export const SITE_TITLE = "Pasindu Bandarigoda | Technology Strategy Advisor";
export const SITE_DESCRIPTION =
    "Pasindu Bandarigoda is a Technology Strategy Advisor helping founders, CEOs, CIOs, CTOs, COOs and leadership teams solve complex problems and create business value through strategic technology decisions.";

export const OWNER_EMAIL = process.env.NEXT_PUBLIC_OWNER_EMAIL ?? "bgpsandaruwan@gmail.com";
export const PHONE_DISPLAY = "+94 77 363 8063";
export const PHONE_E164 = "+94773638063";

export const TOPMATE_URL = "https://topmate.io/pasindu_bandarigoda";
export const LINKEDIN_URL = "https://www.linkedin.com/in/pasindu-bandarigoda/";
export const NZO_URL = "https://www.nzoinnovations.com";
export const ENTERTAIN_PASSPORT_URL = "https://www.entertainpassport.com";

export const PROFILE_IMAGE = "/assets/images/MY images/ps-bandarigoda-profile-002.png";
export const PROFILE_IMAGE_URL = `${SITE_URL}${encodeURI(PROFILE_IMAGE)}`;

export function absoluteUrl(path = "/") {
    return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}
