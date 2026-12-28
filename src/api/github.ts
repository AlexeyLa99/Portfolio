interface GitHubRepository {
    name: string;
    topics: string[];
    description: string | null;
    language: string | null;
    html_url: string;
    stargazers_count: number;
}



export async function fetchRepository(owner: string, repo: string): Promise<GitHubRepository> {
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`);

    if (!response.ok) {
        throw new Error(`GitHub request failed: ${response.status}`);
    }

    return response.json();
}

function getNextPageUrl(link: string | null): string | null {
    if (!link) {
        return null;
    }

    const nextLink = link.split(',').find((part) => part.includes('rel="next"'));

    if (!nextLink) {
        return null;
    }

    return nextLink.slice(nextLink.indexOf('<') + 1, nextLink.indexOf('>'));
}

export async function fetchUserRepositories(
    username: string,
    perPage = 100,
): Promise<GitHubRepository[]> {
    const repositories: GitHubRepository[] = [];
    let url: string | null =
        `https://api.github.com/users/${username}/repos?per_page=${perPage}`;

    while (url) {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`GitHub request failed: ${response.status}`);
        }

        const page: GitHubRepository[] = await response.json();
        repositories.push(...page);
        url = getNextPageUrl(response.headers.get('link'));
    }

    return repositories;
}
