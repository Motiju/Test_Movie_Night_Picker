import { useEffect, useState } from "react"

function Seats3() {

    const [myTable, setMyTable] = useState([])

    function createTable() {
        const myTab = []
        for (let i = 0; i <= 29; i++) {
            myTab.push(i)
        }
        setMyTable(myTab)
    }

    useEffect(() => {
        createTable()
    }, [])

    function isTaken(index) {
        if (index) {
            setMyTable(prev => prev.map((value, i) => i === index ? "taken" : value))
        } else {
            setMyTable(prev => prev.map((value, i) => i === index ? "free" : value))
        }
    }

    return (
        <div>
            <h3>Choose your seats</h3>
            <p>Movie details</p>
            <p>Movie ID: tt2306299</p>
            <br />
            <br /><br />
            <p>SCREEN</p>
            <div id="my_table">
                {myTable.map((cell, index) =>
                    <button key={index} onClick={() => isTaken(index)}>{cell} </button>
                )}
            </div>
        </div>
    )
}

export default Seats3