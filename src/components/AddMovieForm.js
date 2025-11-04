import React, { useState } from 'react';

const AddMovieForm = ({ onAddMovie, isVisible, onToggle }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: '',
    trailerURL: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.rating) {
      alert('Please fill in all required fields');
      return;
    }

    const rating = parseFloat(formData.rating);
    if (rating < 0 || rating > 10) {
      alert('Rating must be between 0 and 10');
      return;
    }

    const newMovie = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      posterURL: formData.posterURL || 'https://via.placeholder.com/300x400?text=No+Image',
      rating: rating,
      trailerURL: formData.trailerURL
    };

    onAddMovie(newMovie);
    setFormData({ title: '', description: '', posterURL: '', rating: '', trailerURL: '' });
  };

  return (
    <div>
      <button className="btn toggle-btn" onClick={onToggle}>
        {isVisible ? 'Hide Add Movie Form' : 'Add New Movie'}
      </button>
      
      {isVisible && (
        <div className="add-movie-form">
          <h3 style={{ marginBottom: '15px', color: '#2c3e50' }}>Add New Movie</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Title *</label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter movie title"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="rating">Rating (0-10) *</label>
                <input
                  id="rating"
                  type="number"
                  name="rating"
                  min="0"
                  max="10"
                  step="0.1"
                  value={formData.rating}
                  onChange={handleChange}
                  placeholder="0-10"
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="posterURL">Poster URL</label>
                <input
                  id="posterURL"
                  type="url"
                  name="posterURL"
                  value={formData.posterURL}
                  onChange={handleChange}
                  placeholder="https://example.com/poster.jpg"
                />
              </div>
              <div className="form-group">
                <label htmlFor="trailerURL">Trailer URL (YouTube Embed)</label>
                <input
                  id="trailerURL"
                  type="url"
                  name="trailerURL"
                  value={formData.trailerURL}
                  onChange={handleChange}
                  placeholder="https://www.youtube.com/embed/VIDEO_ID"
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter movie description"
                  required
                />
              </div>
            </div>
            
            <button type="submit" className="btn">
              Add Movie
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AddMovieForm;