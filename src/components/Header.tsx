import SocialLink from './SocialLink';
import { SocialLinkData } from '../types/socialLink';
import './Header.css';

export default function Header() {
    const socialLinks: SocialLinkData[] = [
        { label: "GitHub", href: "https://github.com/AlexeyLa99" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/alexey-laikov/" },
    ];

    return (
        <header className="site-header container">
            <h2>Alexey Laikov</h2>
            <nav>
                <ul className="social-links">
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