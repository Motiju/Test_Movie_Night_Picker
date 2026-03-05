import { useEffect, useState } from "react"
import { getMovies } from "../../store/useData"
import { useNavigate } from "react-router-dom"

function Movie1() {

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
        navigate("/seats_1")
    }

    return (
        <div>
            <button onClick={goToMainPage}>back</button>
            <h2>I Am Legend (2007)</h2>
            <p>Pick your seats and enjoy</p>
            {/* <img src={data[0].Images[0]} alt="" /> */}
            <p>IMDb: 7.2</p>
            <p>Votes: 533,874</p>
            <p>Metascore: 65</p>
            <h4>Stoty</h4>
            <p>Years after a plague kills most of humanity and transforms the rest into monsters, the sole <br />
                survivor in New York City struggles valiantly to find a cure.</p>
            <p>Movie ID <br />
                tt0480249</p>
            <p>Year <br />
                2007</p>
            <button onClick={goToSeats}>Go To Seats</button>
            <button onClick={goToMainPage}>Back To List</button>
        </div>
    )
}

export default Movie1