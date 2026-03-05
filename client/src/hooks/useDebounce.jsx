export default function useDebounce(value, delay) {
    setTimeout(() => {
        setUserSearch(value.target.value);
        console.log(userSearch);
        for (let movie of data) {
            if ((userSearch === movie.Genre) || (userSearch === movie.Title)) {
                setMatchMovie(...matchMovie, matchMovie.push(movie))
                console.log(matchMovie);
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
    }, delay)
}