export const initialStore = () => {
  return {
    ghibliMovies: [],
    people: [],
    favorites: [],
  }
}


export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'get_movies':
      return {
        ...store,
        ghibliMovies: action.payload
      }

    case `add_favorites`:
      return {
        ...store,
        favorites: [...store.favorites, action.payload]
      }

      case `add_localDataFavorites`:
        return {
          ...store,
          favorites: action.payload
        }

    case `remove_favorites`:
      return {
        ...store, 
        favorites: store.favorites.filter(fav => fav.id !== action.payload)
      }

    case `add_people`:
      return {
        ...store,
        people: action.payload
      }

    default:
      throw Error('Unknown action.');
  }
}