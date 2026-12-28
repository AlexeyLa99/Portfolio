import type { Project } from '../types/project';
import './ProjectCard.css';

import { useQuery } from '@tanstack/react-query';
import { fetchRepository } from '../api/github';

type ProjectCardProps = {
    project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
    const {data, isPending, isError} = useQuery({
        queryKey: ['repository', 'AlexeyLa99', project.id],
        queryFn: () => fetchRepository('AlexeyLa99', project.id),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    return (
        <article className="project-card">
            <h3>{project.title}</h3>
            {project.description && <p>{project.description}</p>}
            <a href={project.githubUrl}>GitHub</a>
            {isPending && <p>Loading stars…</p>}
            {isError && <p>Could not load stars.</p>}
            {data && <p>Stars: {data.stargazers_count}</p>}
            {project.demoUrl && (
                <a href={project.demoUrl}>Demo</a>
                )}
            <ul className="technology-list">
                {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                ))}
            </ul>
            {project.status && (
                <p className="project-status">
                    {project.status === 'completed' ? 'Completed' : 'In progress'}
                </p>
            )}
        </article>
    );
}
