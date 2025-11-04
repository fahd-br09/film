import React, { useState } from 'react';
import MovieList from './MovieList';
import Filter from './Filter';
import AddMovieForm from './AddMovieForm';

const Home = ({ movies, onAddMovie }) => {
  // Filter states
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  
  // Form visibility state
  const [showAddForm, setShowAddForm] = useState(false);

  // Filter movies based on title and rating
  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesRating = ratingFilter === '' || movie.rating >= parseFloat(ratingFilter);
    return matchesTitle && matchesRating;
  });

  return (
    <div>
      <div className="header">
        <h1>🎬 My Movie Collection</h1>
        <p>Discover and manage your favorite movies and TV shows</p>
      </div>

      <AddMovieForm 
        onAddMovie={onAddMovie}
        isVisible={showAddForm}
        onToggle={() => setShowAddForm(!showAddForm)}
      />

      <Filter 
        titleFilter={titleFilter}
        ratingFilter={ratingFilter}
        onTitleChange={setTitleFilter}
        onRatingChange={setRatingFilter}
      />

      <div style={{ marginBottom: '20px', color: '#666' }}>
        Showing {filteredMovies.length} of {movies.length} movies
      </div>

      <MovieList movies={filteredMovies} />
    </div>
  );
};

export default Home;