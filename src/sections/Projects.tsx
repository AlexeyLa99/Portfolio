import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

export default function Projects() {
    return (
        <section>
            <h2>Projects</h2>

            <div className="projects-grid">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
}
