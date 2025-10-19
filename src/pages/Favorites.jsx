import useGlobalReducer from "../hooks/useGlobalReducer";  
import { useEffect } from "react";
import { Card } from "../components/Card";

export const Favorites = () => {

    const { store, dispatch } = useGlobalReducer()

    useEffect(() => {
        console.log(store.favorites);
    }, [])

    const removeFromFavorite = (id) => {
        dispatch({ type: "remove_favorites", payload: id })
    }

    return (
        store.favorites.length > 0 ?
            <div className="w-75 mx-auto d-flex overflow-auto gap-3 p-3">
                {
                    store.favorites.map(movie => (
                        <Card
                            key={movie.id}
                            id={movie.id}
                            title={movie.title}
                            director={movie.director}
                            producer={movie.producer}
                            release={movie.release_date}
                            img={movie.image}
                            originalTitle={movie.original_title}
                            isFavorite={true}
                            removeFromFavorite={removeFromFavorite}
                        />
                    ))
                }
            </div> :
            <div className="text-center mt-3">
                <h1 className="text-light">Not favorites found</h1>
            </div>
    )
}