import { useState } from 'react';
import FilterButtons from './FilterButtons';
import { technologyGroups } from './technologies';
import './ProjectExplorer.css';

const ALL = 'All';
const toolkit = technologyGroups.flatMap(({ items }) =>
  items.map(({ name }) => name)
);

function ProjectLink({ href, project, children }) {
  if (!href) return null;
  return (
    <a href={href} aria-label={`${children}: ${project}`}>
      {children}
    </a>
  );
}

function ProjectCard({ title, tags, text, image, source, demo, selected }) {
  return (
    <li className="project">
      {image ? (
        <img className="project-image" src={image} alt={`${title} screenshot`} />
      ) : (
        <div className="project-image" />
      )}
      <div className="project-body">
        <h3>{title}</h3>
        <p className="project-tags">
          {tags.map((tag, index) => (
            <span key={tag}>
              {index > 0 && ' · '}
              {tag === selected ? <mark>{tag}</mark> : tag}
            </span>
          ))}
        </p>
        <p>{text}</p>
        <div className="project-links">
          <ProjectLink href={source} project={title}>
            Source
          </ProjectLink>
          <ProjectLink href={demo} project={title}>
            Live demo
          </ProjectLink>
        </div>
      </div>
    </li>
  );
}

// Every tag on a project gets a button. Tags that are in technologies.js
// come first, in the same order as the toolkit.
function ProjectExplorer({ projects }) {
  const [selected, setSelected] = useState(ALL);

  const used = [...new Set(projects.flatMap(({ tags }) => tags))];
  const filters = [
    ...toolkit.filter((name) => used.includes(name)),
    ...used.filter((name) => !toolkit.includes(name)),
  ];
  const matches = projects.filter(
    ({ tags }) => selected === ALL || tags.includes(selected)
  );

  return (
    <>
      <FilterButtons
        id="project-filter"
        label="Explore projects by technology"
        options={[ALL, ...filters]}
        selected={selected}
        onSelect={setSelected}
      />
      <p className="filter-count" role="status">
        {matches.length} {matches.length === 1 ? 'project' : 'projects'}
        {selected !== ALL && ` using ${selected}`}
      </p>
      <ul className="projects">
        {matches.map((project) => (
          <ProjectCard key={project.title} selected={selected} {...project} />
        ))}
      </ul>
    </>
  );
}

export default ProjectExplorer;
