import { LINKEDIN_URL, OWNER_EMAIL, PHONE_DISPLAY, PHONE_E164, TOPMATE_URL } from "@/lib/site";
import { ExternalLabel } from "./ArrowLink";

export function ContactChannels({ includePhone = false }: { includePhone?: boolean }) {
    return (
        <ul className="channel-list">
            <li className="channel">
                <span className="channel-label">Email</span>
                <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>
            </li>
            <li className="channel">
                <span className="channel-label">LinkedIn</span>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/pasindu-bandarigoda
                    <ExternalLabel />
                </a>
            </li>
            <li className="channel">
                <span className="channel-label">Schedule a conversation</span>
                <a href={TOPMATE_URL} target="_blank" rel="noopener noreferrer">
                    topmate.io/pasindu_bandarigoda
                    <ExternalLabel />
                </a>
            </li>
            {includePhone && (
                <li className="channel">
                    <span className="channel-label">Phone</span>
                    <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
                </li>
            )}
        </ul>
    );
}
