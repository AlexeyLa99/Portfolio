import type { SocialLinkData } from '../types/socialLink';
import SocialLink from './SocialLink';
import './SocialLinks.css';
import { linkedInUrl } from '../data/socialLinks';

const socialLinks: SocialLinkData[] = [
    { label: 'GitHub', href: 'https://github.com/AlexeyLa99' },
    { label: 'LinkedIn', href: linkedInUrl },
];

export default function SocialLinks() {
    return (
        <ul className="social-links">
            {socialLinks.map((link) => (
                <li key={link.href}>
                    <SocialLink label={link.label} href={link.href} />
                </li>
            ))}
        </ul>
    );
}
