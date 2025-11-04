import React from 'react';

const Filter = ({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) => {
  return (
    <div className="filter-section">
      <h3 style={{ marginBottom: '15px', color: '#2c3e50' }}>Filter Movies</h3>
      <div className="filter-row">
        <div className="filter-group">
          <label htmlFor="title-filter">Search by Title:</label>
          <input
            id="title-filter"
            type="text"
            placeholder="Enter movie title..."
            value={titleFilter}
            onChange={(e) => onTitleChange(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label htmlFor="rating-filter">Minimum Rating:</label>
          <input
            id="rating-filter"
            type="number"
            min="0"
            max="10"
            step="0.1"
            placeholder="0-10"
            value={ratingFilter}
            onChange={(e) => onRatingChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default Filter;