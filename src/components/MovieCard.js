import React from 'react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="movie-card" onClick={handleCardClick}>
      <img 
        src={movie.posterURL} 
        alt={movie.title}
        className="movie-poster"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
        }}
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-rating">⭐ {movie.rating}/10</div>
        <p className="movie-description">
          {movie.description.length > 100 
            ? `${movie.description.substring(0, 100)}...` 
            : movie.description}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;