import './Hero.css';
import CubeCluster from '../components/CubeCluster';
import SocialLinks from '../components/SocialLinks';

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
                <CubeCluster />
            </div>
        </section>
    );
}
