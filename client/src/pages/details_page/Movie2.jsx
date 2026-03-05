import { useEffect, useState } from "react"
import { getMovies } from "../../store/useData"
import { useNavigate } from "react-router-dom"

function Movie2() {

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
        navigate("/seats_2")
    }

    return (
        <div>
            <button onClick={goToMainPage}>back</button>
            <h2>300 (2006)</h2>
            <p>Pick your seats and enjoy</p>
            {/* <img src={data[0].Images[0]} alt="" /> */}
            <p>IMDb: 7.7</p>
            <p>Votes: 611,046</p>
            <p>Metascore: 52</p>
            <h4>Stoty</h4>
            <p>King Leonidas of Sparta and a force of 300 men fight the Persians at Thermopylae in 480 B.C.</p>
            <p>Movie ID <br />
                tt0416449</p>
            <p>Year <br />
                2006</p>
            <button onClick={goToSeats}>Go To Seats</button>
            <button onClick={goToMainPage}>Back To List</button>
        </div>
    )
}

export default Movie2