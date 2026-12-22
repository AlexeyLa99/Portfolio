import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Header from './components/Header';

export default function App() {
    return (
        <>
            <Header />
            <main className="container">
                <Hero />
                <Projects />
            </main>
        </>
    );
}
