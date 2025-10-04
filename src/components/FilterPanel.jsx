import React from 'react';

const FilterPanel = ({ filters, onChange }) => {
  return (
    <div className="filter-panel">
      <label>
        Region:
        <select value={filters.region} onChange={(e) => onChange({ ...filters, region: e.target.value })}>
          <option value="">All</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Africa">Africa</option>
        </select>
      </label>
      <label>
        Type:
        <select value={filters.type} onChange={(e) => onChange({ ...filters, type: e.target.value })}>
          <option value="">All</option>
          <option value="Beach">Beach</option>
          <option value="Mountain">Mountain</option>
          <option value="City">City</option>
        </select>
      </label>
    </div>
  );
};

export default FilterPanel;