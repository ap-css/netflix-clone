import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import './Home.css';

// Free Movie API - No API key required
const API_BASE = 'https://imdb.iamidiotareyoutoo.com/search';

const SEARCH_TERMS = ['2024', 'action', 'comedy', 'drama', 'Marvel', 'Batman', 'Inception', 'Avatar'];

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, logout } = useAuth();

  useEffect(() => {
    let isMounted = true;

    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch from multiple searches in parallel for variety
        const responses = await Promise.all(
          SEARCH_TERMS.map((term) =>
            fetch(`${API_BASE}?q=${encodeURIComponent(term)}`)
          )
        );

        const allMovies = new Map(); // Dedupe by IMDB_ID

        for (const response of responses) {
          if (!response.ok) continue;
          const data = await response.json();
          if (data?.ok && Array.isArray(data.description)) {
            data.description.forEach((m) => {
              const id = m['#IMDB_ID'];
              if (id && !allMovies.has(id)) {
                allMovies.set(id, {
                  id,
                  title: m['#TITLE'],
                  year: m['#YEAR'],
                  poster: m['#IMG_POSTER'],
                  rank: m['#RANK'],
                  vote_average: m['#RANK'] ? (100000 - m['#RANK']) / 10000 : 7,
                });
              }
            });
          }
        }

        if (isMounted) {
          const movieList = Array.from(allMovies.values());
          if (movieList.length > 0) {
            setMovies(movieList);
            setError(null);
          } else {
            setError('No movies found. Please try again later.');
          }
        }
      } catch (err) {
        if (isMounted && err.name !== 'AbortError') {
          setError(err.message || 'Failed to load movies. Check your connection.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMovies();

    return () => {
      isMounted = false;
    };
  }, []);

  const movieGrid = useMemo(() => {
    if (!movies?.length) {
      return (
        <div className="no-movies">
          <p>No movies available at the moment.</p>
        </div>
      );
    }

    return movies.map((movie) => (
      <div key={movie.id} className="movie-card">
        <img
          src={movie.poster || 'https://via.placeholder.com/300x450?text=No+Image'}
          alt={movie.title}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
          }}
        />
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p className="movie-rating">⭐ {movie.vote_average?.toFixed(1)} • {movie.year}</p>
        </div>
      </div>
    ));
  }, [movies]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-container">
        <nav className="navbar">
          <div className="nav-content">
            <h1 className="logo">NETFLIX</h1>
            <div className="nav-right">
              <span className="username">Welcome, {user?.username}</span>
              <button onClick={logout} className="logout-btn">Sign Out</button>
            </div>
          </div>
        </nav>
        <div className="error-container">
          <h2>Error loading movies</h2>
          <p>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="retry-btn"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="nav-content">
          <h1 className="logo">NETFLIX</h1>
          <div className="nav-right">
            <span className="username">Welcome, {user?.username}</span>
            <button onClick={logout} className="logout-btn">Sign Out</button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <div className="hero-section">
          <h2>Popular Movies</h2>
          <p>Discover movies across genres</p>
        </div>

        <div className="movies-grid">{movieGrid}</div>
      </main>
    </div>
  );
};

export default Home;
