import { writeFile } from 'node:fs/promises';
import { fetchUserRepositories } from '../src/api/github.ts';

const repositories = await fetchUserRepositories('AlexeyLa99');

const projects = repositories
    .filter((repository) => repository.topics.includes('portfolio'))
    .map(({ name, description, language, html_url }) => ({
        name,
        description,
        language,
        html_url,
    }));

const output = new URL('../src/data/repositories.json', import.meta.url);
await writeFile(output, JSON.stringify(projects, null, 2) + '\n');

console.log(`Saved ${projects.length} repositories.`);
