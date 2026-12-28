import './About.css';

export default function About() {
    return (
        <section id="about" className="profile-section" aria-labelledby="about-title">
            <h2 id="about-title">About</h2>
            <div className="about-content">
                <p>
                    I’m a software engineer focused on full-stack development. I enjoy
                    working on both sides of a feature, from making a form easy to use
                    on a phone to handling a failed submission on the server.
                </p>
                <article className="about-experience" id="studio70">
                    <h3>Client work · Studio70</h3>
                    <p>
                        I built a health questionnaire for Studio70, a tattoo studio.
                        Clients can complete it in Hebrew or English. The server checks
                        the appointment details and encrypts the answers before saving them.
                    </p>
                    <p>
                        I tested the form on mobile and checked that submissions could
                        recover after a connection interruption.
                    </p>
                    <a href="https://studio70.company/">
                        Visit Studio70 <span aria-hidden="true">↗</span>
                    </a>
                </article>
            </div>
        </section>
    );
}
