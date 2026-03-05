import { useEffect, useState } from "react"
import { getMovies } from "../../store/useData"
import { useNavigate } from "react-router-dom"

function Movie4() {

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
        navigate("/seats_4")
    }

    return (
        <div>
            <button onClick={goToMainPage}>back</button>
            <h2>The Wolf of Wall Street (2013)</h2>
            <p>Pick your seats and enjoy</p>
            {/* <img src={data[0].Images[0]} alt="" /> */}
            <p>IMDb: 8.2</p>
            <p>Votes: 786,985</p>
            <p>Metascore: 75</p>
            <h4>Stoty</h4>
            <p>Based on the true story of Jordan Belfort, from his rise to a wealthy stock-broker living the high <br />
                life to his fall involving crime, corruption and the federal government.</p>
            <p>Movie ID <br />
                tt0993846</p>
            <p>Year <br />
                2013</p>
            <button onClick={goToSeats}>Go To Seats</button>
            <button onClick={goToMainPage}>Back To List</button>
        </div>
    )
}

export default Movie4