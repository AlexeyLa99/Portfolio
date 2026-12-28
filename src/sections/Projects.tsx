import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

export default function Projects() {
    const track = useRef<HTMLDivElement>(null);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    useEffect(() => {
        const list = track.current;
        if (!list) return;

        const updateControls = () => {
            const { scrollLeft, scrollWidth, clientWidth } = list;
            setAtStart(scrollLeft <= 1);
            setAtEnd(scrollLeft + clientWidth >= scrollWidth - 1);
        };

        const observer = new ResizeObserver(updateControls);
        observer.observe(list);
        list.addEventListener('scroll', updateControls);
        return () => {
            observer.disconnect();
            list.removeEventListener('scroll', updateControls);
        };
    }, []);

    function moveByCard(direction: -1 | 1) {
        const list = track.current;
        if (!list || list.children.length < 2) return;

        const first = list.children[0].getBoundingClientRect();
        const second = list.children[1].getBoundingClientRect();
        list.scrollBy({ left: direction * (second.left - first.left) });
    }

    return (
        <section aria-labelledby="projects-title">
            <div className="projects-heading">
                <h2 id="projects-title">Projects</h2>
                <div className="projects-controls">
                    <button
                        type="button"
                        aria-label="Previous project"
                        aria-controls="projects-track"
                        disabled={atStart}
                        onClick={() => moveByCard(-1)}
                    >
                        ←
                    </button>
                    <button
                        type="button"
                        aria-label="Next project"
                        aria-controls="projects-track"
                        disabled={atEnd}
                        onClick={() => moveByCard(1)}
                    >
                        →
                    </button>
                </div>
            </div>

            <div
                id="projects-track"
                className="projects-track"
                ref={track}
                tabIndex={0}
                role="group"
                aria-label="Project cards"
                onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key !== 'Home' && event.key !== 'End') return;

                    event.preventDefault();
                    const list = event.currentTarget;
                    list.scrollTo({ left: event.key === 'Home' ? 0 : list.scrollWidth });
                }}
            >
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
}
