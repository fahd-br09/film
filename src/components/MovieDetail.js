import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieDetail = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-detail-container">
        <div className="movie-detail-header">
          <button onClick={() => navigate('/')} className="back-button">
            ← Back to Home
          </button>
        </div>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h2>Movie not found</h2>
          <p>The movie you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-detail-container">
      <div className="movie-detail-header">
        <button onClick={() => navigate('/')} className="back-button">
          ← Back to Home
        </button>
      </div>
      
      <div className="movie-detail-content">
        <div className="movie-detail-info">
          <img 
            src={movie.posterURL} 
            alt={movie.title}
            className="movie-detail-poster"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
            }}
          />
          <div className="movie-detail-text">
            <h1 className="movie-detail-title">{movie.title}</h1>
            <div className="movie-detail-rating">⭐ {movie.rating}/10</div>
            <p className="movie-detail-description">{movie.description}</p>
          </div>
        </div>
        
        {movie.trailerURL && (
          <div className="movie-trailer-section">
            <h2>Watch Trailer</h2>
            <div className="trailer-container">
              <iframe
                src={movie.trailerURL}
                title={`${movie.title} Trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="trailer-iframe"
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetail;