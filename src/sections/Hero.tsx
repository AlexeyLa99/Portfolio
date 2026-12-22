import { useState } from 'react';
import './Hero.css';

export default function Hero() {
    const name = 'Alexey Laikov';
    const [showAbout, setShowAbout] = useState(false);
    return (
        <section className="hero">
            <h1>Hello, {name}!</h1>
            <button
                type="button"
                aria-expanded={showAbout}
                onClick={() => setShowAbout(previous => !previous)}
                >
                    {showAbout ? 'Read less' : 'Read more'}
                </button>
            {showAbout && (
                <p>
                    I'm a software engineer with a passion for building web applications.
                </p>
            )}
        </section>
    );
}