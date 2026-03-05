import { useEffect, useState } from "react"
import { getMovies } from "../../store/useData"
import { useNavigate } from "react-router-dom"

function Movie3() {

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
        navigate("/seats_3")
    }

    return (
        <div>
            <button onClick={goToMainPage}>back</button>
            <h2>The Avengers (2012)</h2>
            <p>Pick your seats and enjoy</p>
            {/* <img src={data[0].Images[0]} alt="" /> */}
            <p>IMDb: 8.1</p>
            <p>Votes: 1,003,301</p>
            <p>Metascore: 69</p>
            <h4>Stoty</h4>
            <p>Earth's mightiest heroes must come together and learn to fight as a team if they are to stop the <br />
                mischievous Loki and his alien army from enslaving humanity. </p>
            <p>Movie ID <br />
                tt0848228</p>
            <p>Year <br />
                2012</p>
            <button onClick={goToSeats}>Go To Seats</button>
            <button onClick={goToMainPage}>Back To List</button>
        </div>
    )
}

export default Movie3