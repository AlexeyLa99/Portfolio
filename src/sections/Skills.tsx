import { projects } from '../data/projects';
import './Skills.css';

const skills = [
    {
        area: 'Frontend',
        technologies: ['React', 'TypeScript', 'CSS', 'Three.js'],
        example: 'I built this portfolio with a responsive layout and an interactive 3D scene.',
        projectId: 'Portfolio',
    },
    {
        area: 'Backend',
        technologies: ['Node.js', 'TypeScript', 'REST APIs'],
        example: 'I validated appointment details and encrypted health questionnaire responses on the server.',
        projectId: 'studio70',
    },
    {
        area: 'Software engineering',
        technologies: ['Java', 'Maven', 'Multithreading'],
        example: 'I used multiple threads to crawl web pages and analyze their content.',
        projectId: 'web-crawler-java',
    },
    {
        area: 'Development tools',
        technologies: ['Git', 'OpenAI Codex', 'Grok Builder'],
        example: 'I work with Codex through Grok Builder to explore implementation options, review code changes, and test this portfolio on different screen sizes.',
    },
];

export default function Skills() {
    return (
        <section id="skills" className="profile-section" aria-labelledby="skills-title">
            <h2 id="skills-title">Skills</h2>
            <div className="skills-list">
                {skills.map(({ area, technologies, example, projectId }) => {
                    const project = projects.find(({ id }) => id === projectId);
                    return (
                        <div className="skill-group" key={area}>
                            <h3>{area}</h3>
                            <ul>
                                {technologies.map((technology) => (
                                    <li key={technology}>{technology}</li>
                                ))}
                            </ul>
                            <p>{example}</p>
                            {projectId === 'studio70' && (
                                <a href="#studio70">
                                    Studio70 <span aria-hidden="true">↑</span>
                                </a>
                            )}
                            {project && (
                                <a href={project.githubUrl}>
                                    {project.title} <span aria-hidden="true">↗</span>
                                </a>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
