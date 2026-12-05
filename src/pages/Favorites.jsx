import '../Css/Favorites.css';
import { useMovieContext } from '../context/Moviecontext';
import MovieCard from '../components/moviecard';

function Favorite() {
  const { favorites } = useMovieContext();

  if (favorites && favorites.length > 0) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>
        <div className="movies-grid-fav">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id}></MovieCard>
          ))}
        </div>
      </div>
    );
  } else {
    return (
      <div className="favorites-empty">
        <h2>No Favorite Yet</h2>
        <p>Add some movie</p>
      </div>
    );
  }
}

export default Favorite;
