import SocialLink from './SocialLink';
import { SocialLinkData } from '../types/socialLink';

export default function Header() {
    const socialLinks: SocialLinkData[] = [
        { label: "GitHub", href: "https://github.com/AlexeyLa99" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/alexey-laikov/" },
    ];

    return (
        <header>
            <h2>Alexey Laikov</h2>
            <nav>
                <ul>
                    {socialLinks.map((link) => (
                        <li key={link.href}>
                            <SocialLink label={link.label} href={link.href} />
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}