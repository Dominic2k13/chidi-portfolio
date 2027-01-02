import { useState } from 'react';
import { FaArrowRight, FaGithub } from 'react-icons/fa';
import ClassProfile from './ClassProfile';
import { classProfile, projects } from '../content/projects';
import type { ProjectCategory } from '../types';

const labels: [ProjectCategory, string][] = [
  ['Website', 'Websites'],
  ['Web app', 'Web apps'],
  ['Mobile app', 'Mobile apps'],
  ['Backend', 'Backend systems'],
  ['Other', 'Other'],
];
const used = new Set([classProfile, ...projects].flatMap((p) => p.categories));
const filters = labels.filter(([c]) => used.has(c));

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | null>(null);
  const shown = projects.filter((p) => !filter || p.categories.includes(filter));

  return (
    <section id="projects" className="band">
      <div className="wrap">
        <h2>Projects I've designed and built</h2>
        <div className="filters" role="group" aria-label="Filter projects by type">
          <button type="button" aria-pressed={!filter} onClick={() => setFilter(null)}>All</button>
          {filters.map(([c, label]) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>{label}</button>
          ))}
        </div>
        {(!filter || classProfile.categories.includes(filter)) && <ClassProfile />}
        <div className="projects">
          {shown.map((p) => (
            <article key={p.title} className="card">
              <div className={p.fit ? `shot ${p.fit}` : 'shot'}>
                <img src={p.image} alt={p.fit === 'logo' ? `${p.title} logo` : `${p.title} website`} loading="lazy" />
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              {(p.role || p.status) && <p className="meta">{[p.role, p.status].filter(Boolean).join(', ')}</p>}
              <p className="meta">{p.tech}</p>
              {(p.live || p.github) && (
                <div className="links">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${p.title} site`}>
                      Visit site <FaArrowRight aria-hidden="true" />
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} code on GitHub`}>
                      <FaGithub aria-hidden="true" /> Code
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
