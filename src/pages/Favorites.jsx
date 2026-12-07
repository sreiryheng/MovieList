import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";   

function Favorites(){
    const { favorites } = useMovieContext();

    if (favorites) {
        return (
            <div className="favorites-container">
                <h2>Your Favorites</h2>
            
        <div className="movies-grid">
            {favorites.map((movie) => (<MovieCard key={movie.id} movie={movie} />))}
        </div>
        </div>
    );
}

    return (
        <div className="favorites-empty">
            <h2>No favorites yet</h2>
            <p>Start adding some movies to your favorites list!</p>
        </div>
    );
}
export default Favorites;