import type { Project } from '../types/project';
import repositories from './repositories.json';

const projectDetails: Record<string, Partial<Project>> = {
    'heart-disease-screening-ml': {
        title: 'Heart Disease Screening',
        description: 'A machine learning model that estimates heart disease risk and tests screening thresholds to reduce missed cases.',
    },
    'london-smart-meters': {
        title: 'London Smart Meters',
        description: 'A data pipeline and dashboard for exploring 166 million electricity readings from London households.',
        technologies: ['Python', 'SQLite', 'Streamlit'],
    },
    'oop1_project--Cat-and-Mouse-game-SFML-': {
        title: 'Cat and Mouse',
        description: 'A C++ game where the player steers a mouse through levels with cheese, doors and two types of cats.',
        technologies: ['C++', 'SFML'],
    },
    'Wildlife-AI-Monitor-React': {
        title: 'Wildlife AI Monitor',
        description: 'An early prototype for tracking wildlife sightings, with typed detection data and a backend health check.',
        technologies: ['Next.js', 'TypeScript', 'FastAPI'],
    },
    Portfolio: {
        description: 'My responsive portfolio with an interactive 3D scene and project data synced from GitHub.',
        technologies: ['React', 'TypeScript', 'Vite'],
    },
    'web-crawler-java': {
        title: 'Concurrent Web Crawler',
        description: 'A Java crawler that fetches pages in parallel, skips duplicate URLs and exports analysis reports as JSON or CSV.',
        technologies: ['Java', 'Maven'],
        status: 'completed',
    },
};

const hiddenRepositories = new Set(['AlexeyLa99', 'cafe_finder']);
const featuredProjects = ['Portfolio', 'web-crawler-java', 'london-smart-meters'];

function projectRank(id: string) {
    const rank = featuredProjects.indexOf(id);
    return rank === -1 ? featuredProjects.length : rank;
}

export const projects: Project[] = repositories
    .filter((repository) => !hiddenRepositories.has(repository.name))
    .map((repository) => {
        const details = projectDetails[repository.name];
        const title = repository.name.replace(/[-_]+/g, ' ').trim();

        return {
            id: repository.name,
            title: details?.title ?? title,
            description: details?.description ?? repository.description ?? undefined,
            technologies: details?.technologies ?? (repository.language ? [repository.language] : []),
            githubUrl: repository.html_url,
            status: details?.status,
        };
    })
    .sort((first, second) => projectRank(first.id) - projectRank(second.id));
