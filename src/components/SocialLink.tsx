import type { SocialLinkData } from '../types/socialLink';

export default function SocialLink({ label, href }: SocialLinkData) {
    return <a href={href}>{label}</a>;
}