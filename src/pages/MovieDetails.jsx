import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { fetchUrlsMovies } from "../services/ghibliApi";


export const MovieDetails = () => {

    const { store, dispatch } = useGlobalReducer()
    const [peopleurl, setPeopleUrl] = useState([])
    const [people, setPeople] = useState([])

    const { id } = useParams()

    const [currentMovie, setCurrentMovie] = useState(null)


    useEffect(() => {
        setCurrentMovie(store.ghibliMovies.find(movie => movie.id == id))
    }, [id])

    useEffect(() => {
        if (currentMovie) {
            setPeopleUrl(currentMovie.people)
        }
        if (peopleurl) {
            const getPeopleUrls = async () => {
                const data = await fetchUrlsMovies(peopleurl);
                setPeople(data);
            }
            getPeopleUrls()
        }

    }, [currentMovie, peopleurl])

    if (!currentMovie) {
        return <p>Cargando...</p>
    }

    console.log(people)
    return (
        <>
            <div className="card mt-5 w-75 mx-auto infoCard border border-3 border-dark rounded-3">
                <div className="row g-0">
                    <div className="col-md-4 my-auto">
                        <img src={currentMovie.movie_banner} className="img-fluid rounded-start e-2" alt="..." />
                    </div>
                    <div className="col-md-8 border-start border-black">
                        <div className="card-body">
                            <h3 className="card-title">{currentMovie.title} || {currentMovie.original_title}</h3>
                            <p className="card-text">{currentMovie.description}</p>
                            <p className="card-text"><small className="text-body-secondary">Released date: {currentMovie.release_date}</small></p>

                            <h6 className="pb-3">People:</h6>
                            <ul className="people-grid border p-3">
                                {
                                    people.length > 1 ?
                                        people.map(person => (
                                            <li><strong>{person.name}</strong></li>
                                        )) :
                                        <p>Not people enough</p>
                                }
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};