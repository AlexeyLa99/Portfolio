import './Header.css';

export default function Header() {
    return (
        <header className="site-header container" id="top">
            <a className="site-logo" href="#top" aria-label="Alexey Laikov — Back to top">
                <span className="logo-mark" aria-hidden="true" />
            </a>
            <nav className="site-nav" aria-label="Main">
                <a href="#projects-title">Projects</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a className="contact-link" href="#contact">
                    Let’s talk <span aria-hidden="true">↓</span>
                </a>
            </nav>
        </header>
    );
}
