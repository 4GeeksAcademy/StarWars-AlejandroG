
export const getMovies = async () => {
    const response = await fetch("https://ghibliapi.vercel.app/films")

    const data = await response.json()
    return data;
}

export const getPeople = async () => {
    const response = await fetch("https://ghibliapi.vercel.app/people")

    const data = await response.json()
    return data;
}

export const fetchUrlsMovies = async (peopleUrl) => {
    try {
        const promises = peopleUrl.map(async (url) => {
            const response = await fetch(url)
            return response.json()
        })

        const data = await Promise.all(promises)
        return data;

    } catch (error) {
        console.log(error)
    }

}