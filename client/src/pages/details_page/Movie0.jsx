import { useEffect, useState } from "react"
import { getMovies } from "../../store/useData"
import { useNavigate } from "react-router-dom"

function Movie0() {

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

    function goToSeats(){
        navigate("/seats_0")
    }

    return (
        <div>
            <button onClick={goToMainPage}>back</button>
            <h2>Avatar (2009)</h2>
            <p>Pick your seats and enjoy</p>
            {/* <img src={data[0].Images[0]} alt="" /> */}
            <p>IMDb: 7.9</p>
            <p>Votes: 890,617</p>
            <p>Metascore: 83</p>
            <h4>Stoty</h4>
            <p>A paraplegic marine dispatched to the moon Pandora on a unique mission becomes torn <br />
                between following his orders and protecting the world he feels is his home.</p>
            <p>Movie ID <br />
                tt0499549</p>
            <p>Year <br />
                2009</p>
            <button onClick={goToSeats}>Go To Seats</button>
            <button onClick={goToMainPage}>Back To List</button>
        </div>
    )
}

export default Movie0