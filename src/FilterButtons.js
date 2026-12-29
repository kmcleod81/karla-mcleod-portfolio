import './FilterButtons.css';

function FilterButtons({ id, label, options, selected, onSelect }) {
  return (
    <>
      <p id={id} className="filter-label">
        {label}
      </p>
      <div className="filters" role="group" aria-labelledby={id}>
        {options.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === selected}
            onClick={() => onSelect(name)}
          >
            {name}
          </button>
        ))}
      </div>
    </>
  );
}

export default FilterButtons;
