import { useState } from 'react';
import FilterButtons from './FilterButtons';
import { technologyGroups } from './technologies';
import './Toolkit.css';

const ALL = 'All';
const groupTitles = technologyGroups.map(({ title }) => title);

function TechnologyIcon({ path, color, backing, outline }) {
  const paint = outline
    ? { fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round' }
    : { fill: color };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {backing && (
        <rect x="1" y="1" width="22" height="22" fill={backing} />
      )}
      <path d={path} {...paint} />
    </svg>
  );
}

function Toolkit() {
  const [selected, setSelected] = useState(groupTitles[0]);

  const groups = technologyGroups.filter(
    ({ title }) => selected === ALL || title === selected
  );

  return (
    <>
      <FilterButtons
        id="toolkit-filter"
        label="Explore my toolkit by area"
        options={[...groupTitles, ALL]}
        selected={selected}
        onSelect={setSelected}
      />
      {groups.map(({ title, items }) => (
        <div className="technology-group" key={title}>
          {selected === ALL && <h3>{title}</h3>}
          <ul className="technologies" aria-label={title}>
            {items.map(({ name, ...icon }) => (
              <li key={name}>
                <TechnologyIcon {...icon} />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default Toolkit;
