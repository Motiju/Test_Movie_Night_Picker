import { useState, useEffect } from "react"
import { getMovies } from "../../store/useData"

function AllMovies() {

    const [data, setData] = useState([])
    const [userSearch, setUserSearch] = useState("")
    const [matchMovie, setMatchMovie] = useState([])

    useEffect(() => {
        async function loadData() {
            const allData = await getMovies()
            setData(allData)
        }
        loadData()
    }, [])

    function goToMovieDetail(index) {
        console.log(index);
    }

    function userFilter(e) {
        setUserSearch(e.target.value);
        console.log(userSearch);
        for (let movie of data) {
            if ((userSearch === movie.Genre) || (userSearch === movie.Title)) {
                console.log("good");
                setMatchMovie(movie)
            }
        if (matchMovie) {
            matchMovie.map((eachMovie, index) => {
                return (
                    <div key={index}>
                        <img src={eachMovie.Images[0]} alt="a picture from the movie" />
                        <p>{eachMovie.Title}</p>
                        <p>Year {eachMovie.Year}</p>
                        <p>Runtime {eachMovie.Runtime}</p>
                        <p>Genre {eachMovie.Genre}</p>
                        <p>Language {eachMovie.Language}</p>
                        <button onClick={() => goToMovieDetail(index)}>Select Seats</button>
                    </div>
                )
            })
        }
        }
        //     setMyTable(prev => prev.map((value, i) => i === index ? <FaBomb /> : value))
    }

    return (
        <div>
            <input type="text" placeholder='Search movie by title or genre' onChange={userFilter} />
            {data.map((movie, index) => {
                return (
                    <div key={index}>
                        <img src={movie.Images[0]} alt="a picture from the movie" />
                        <p>{movie.Title}</p>
                        <p>Year {movie.Year}</p>
                        <p>Runtime {movie.Runtime}</p>
                        <p>Genre {movie.Genre}</p>
                        <p>Language {movie.Language}</p>
                        <button onClick={() => goToMovieDetail(index)}>Select Seats</button>
                    </div>

                )
            })}
        </div>
    )
}

export default AllMovies