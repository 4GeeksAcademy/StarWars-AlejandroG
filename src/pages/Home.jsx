import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Card } from "../components/Card.jsx";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	const addToFavorite = (id) => {
		const favoriteMovie = store.ghibliMovies.find(movie => movie.id === id);

		const canBeAdded = store.favorites.some(favorite => favorite.id === favoriteMovie.id)
		
		if(!canBeAdded) {
			dispatch({type : "add_favorites", payload : favoriteMovie})
		}
	}

	const removeFromFavorite = (id) =>{
		dispatch({type : "remove_favorites", payload : id})
	}

	return (

		<div className="w-75 mx-auto d-flex overflow-auto gap-3 p-3 border border-3 border-dark rounded-3">
			{
				store.ghibliMovies.map(movie => (
					<Card
						key={movie.id}
						id = {movie.id}
						title={movie.title}
						director={movie.director}
						producer={movie.producer}
						release={movie.release_date}
						img={movie.image}
						originalTitle = {movie.original_title}
						isFavorite = {store.favorites.some(favorite => favorite.id === movie.id)}
						addToFavorite = {addToFavorite}
						removeFromFavorite = {removeFromFavorite}
					/>
				))
			}
		</div>
	);
}; 