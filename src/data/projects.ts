import type { Project } from '../types/project';
import repositories from './repositories.json';

const projectDetails: Record<string, Partial<Project>> = {
    'web-crawler-java': {
        title: 'Concurrent Web Crawler',
        description: 'A multithreaded web crawler and content analyzer.',
        technologies: ['Java', 'Maven'],
        status: 'completed',
    },
};

export const projects: Project[] = repositories.map((repository) => {
    const details = projectDetails[repository.name];

    return {
        id: repository.name,
        title: details?.title ?? repository.name,
        description: repository.description ?? details?.description,
        technologies: details?.technologies ?? (repository.language ? [repository.language] : []),
        githubUrl: repository.html_url,
        status: details?.status,
    };
});