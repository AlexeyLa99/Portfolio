import Hero from './sections/Hero';
import Projects from './sections/Projects';
import About from './sections/About';
import Skills from './sections/Skills';
import Header from './components/Header';
import Contact from './sections/Contact';

export default function App() {
    return (
        <>
            <Header />
            <main className="container">
                <Hero />
                <Projects />
                <About />
                <Skills />
                <Contact />
            </main>
        </>
    );
}
