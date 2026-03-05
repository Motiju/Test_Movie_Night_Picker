import { useEffect, useState } from "react"
import { getMovies } from "../../store/useData"
import { useNavigate } from "react-router-dom"

function Movie5() {

    const navigate = useNavigate();
    const [data, setData] = useState([])

    useEffect(() => {
        async function loadData() {
            const allData = await getMovies()
            setData(allData)
        }
        loadData()
    }, [])

    function goToMainPage() {
        navigate("/")
    }

    function goToSeats() {
        navigate("/seats_5")
    }

    return (
        <div>
            <button onClick={goToMainPage}>back</button>
            <h2>Interstellar (2014)</h2>
            <p>Pick your seats and enjoy</p>
            {/* <img src={data[0].Images[0]} alt="" /> */}
            <p>IMDb: 8.6</p>
            <p>Votes: 937,412</p>
            <p>Metascore: 74</p>
            <h4>Stoty</h4>
            <p>
                A team of explorers travel through a wormhole in space in an attempt to ensure humanity's  <br />
                survival.
            </p>
            <p>Movie ID <br />
                tt0816692</p>
            <p>Year <br />
                2014</p>
            <button onClick={goToSeats}>Go To Seats</button>
            <button onClick={goToMainPage}>Back To List</button>
        </div>
    )
}

export default Movie5