type ProjectStatus = 'completed' | 'in-progress';

export interface Project {
    id: string;
    title: string;
    description?: string;
    technologies: string[];
    githubUrl: string;
    status?: ProjectStatus;
    demoUrl?: string;
}