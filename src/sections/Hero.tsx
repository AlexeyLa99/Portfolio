import './Hero.css';
import { lazy, Suspense } from 'react';
import SocialLinks from '../components/SocialLinks';

const CubeCluster = lazy(() => import('../components/CubeCluster'));

export default function Hero() {
    const name = 'Alexey Laikov';

    return (
        <section className="hero">
            <div>
                <p className="hero-role">Software Engineer</p>
                <h1>{name}</h1>
                <p>I build web apps with mobile-friendly forms and secure backends.</p>
                <div className="hero-actions">
                    <a className="projects-link" href="#projects-title">
                        View projects <span aria-hidden="true">↓</span>
                    </a>
                    <SocialLinks />
                </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
                <Suspense fallback={<canvas className="cube-fallback" />}>
                    <CubeCluster />
                </Suspense>
            </div>
        </section>
    );
}
