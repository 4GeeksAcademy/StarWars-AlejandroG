import { json, Outlet } from "react-router-dom/dist"
import ScrollToTop from "../components/ScrollToTop"
import { Navbar } from "../components/Navbar"
import { Footer } from "../components/Footer"
import { getMovies, getPeople } from "../services/ghibliApi"
import { useEffect, useState } from "react"
import useGlobalReducer from "../hooks/useGlobalReducer"


export const Layout = () => {
    const { store, dispatch } = useGlobalReducer()
    const [isInitialized, setIsInitialized] = useState(false)

    const getApiReferences = async () => {
        const moviesData = await getMovies();
        const peopleData = await getPeople();
        dispatch({ type: "get_movies", payload: moviesData });
        dispatch({ type: "add_people", payload: peopleData });
    }

    useEffect(() => {
        getApiReferences()
        const getFavoritesLocalData = localStorage.getItem("favorites")
        if (getFavoritesLocalData) {
            const favoritesData = JSON.parse(getFavoritesLocalData)
            console.log(favoritesData)
            dispatch({ type: "add_localDataFavorites", payload: favoritesData })
            setIsInitialized(true)
        }
    }, [])

    useEffect(() => {
        if(isInitialized){
            localStorage.setItem("favorites", JSON.stringify(store.favorites))
        }
    }, [store.favorites])
    return (
        <ScrollToTop>
            <Navbar />
            <Outlet />
            <Footer />
        </ScrollToTop>
    )
}