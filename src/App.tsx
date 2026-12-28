import Hero from './sections/Hero';
import Projects from './sections/Projects';
import About from './sections/About';
import Skills from './sections/Skills';
import Header from './components/Header';
import Contact from './sections/Contact';
import { email } from './data/socialLinks';

export default function App() {
    return (
        <>
            <a className="skip-link" href="#main-content">Skip to main content</a>
            <Header />
            <main id="main-content" className="container" tabIndex={-1}>
                <Hero />
                <Projects />
                <About />
                <Skills />
                <Contact />
            </main>
            <footer className="container">
                <details className="accessibility-statement">
                    <summary>Accessibility statement</summary>
                    <p>
                        You can navigate this portfolio with a keyboard. Use Tab to move between
                        links and buttons. When the project list has focus, use Home and End
                        to reach the first and last projects.
                    </p>
                    <p>
                        The layout adapts to larger text. The 3D cubes stay still when you
                        enable reduced motion on your device.
                    </p>
                    <p>
                        If you encounter a barrier or need an alternative format, email me at{' '}
                        <a href={`mailto:${email}`}>{email}</a>. Please describe the page
                        section and what you were trying to do.
                    </p>
                </details>
            </footer>
        </>
    );
}
