import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
    return (
        <section>
            <h2>Projects</h2>

            {projects.map((project) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                />
            ))}
        </section>
    );
}
