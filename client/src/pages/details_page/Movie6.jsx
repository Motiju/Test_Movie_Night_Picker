import { useEffect, useState } from "react"
import { getMovies } from "../../store/useData"
import { useNavigate } from "react-router-dom"

function Movie6() {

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
        navigate("/seats_6")
    }

    return (
        <div>
            <button onClick={goToMainPage}>back</button>
            <h2>Vikings (2013)</h2>
            <p>Pick your seats and enjoy</p>
            {/* <img src={data[0].Images[0]} alt="" /> */}
            <p>IMDb: 8.6</p>
            <p>Votes: 198,041</p>
            <p>Metascore: N/A</p>
            <h4>Stoty</h4>
            <p>The world of the Vikings is brought to life through the journey of Ragnar Lothbrok, the first <br />
                Viking to emerge from Norse legend and onto the pages of history - a man on the edge of myth.</p>
            <p>Movie ID <br />
                tt2306299</p>
            <p>Year <br />
                2013</p>
            <button onClick={goToSeats}>Go To Seats</button>
            <button onClick={goToMainPage}>Back To List</button>
        </div>
    )
}

export default Movie6