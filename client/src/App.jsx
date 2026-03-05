import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home_page/Home'
import Details from './pages/details_page/Details'
import Seats from './pages/seats_page/Seats'
import Movie0 from './pages/details_page/Movie0'
import Movie1 from './pages/details_page/Movie1'
import Movie2 from './pages/details_page/Movie2'
import Movie3 from './pages/details_page/Movie3'
import Movie4 from './pages/details_page/Movie4'
import Movie5 from './pages/details_page/Movie5'
import Movie6 from './pages/details_page/Movie6'
import Seats0 from './pages/seats_page/Seats0'
import Seats1 from './pages/seats_page/Seats1'
import Seats2 from './pages/seats_page/Seats2'
import Seats3 from './pages/seats_page/Seats3'
import Seats4 from './pages/seats_page/Seats4'
import Seats5 from './pages/seats_page/Seats5'
import Seats6 from './pages/seats_page/Seats6'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home></Home>} />
          <Route path="/details" element={<Details></Details>} />
          <Route path="/seats" element={<Seats></Seats>} />
          <Route path="/movie_0" element={<Movie0></Movie0>} />
          <Route path="/movie_1" element={<Movie1></Movie1>} />
          <Route path="/movie_2" element={<Movie2></Movie2>} />
          <Route path="/movie_3" element={<Movie3></Movie3>} />
          <Route path="/movie_4" element={<Movie4></Movie4>} />
          <Route path="/movie_5" element={<Movie5></Movie5>} />
          <Route path="/movie_6" element={<Movie6></Movie6>} /> 
          <Route path="/seats_0" element={<Seats0></Seats0>} />
          <Route path="/seats_1" element={<Seats1></Seats1>} />
          <Route path="/seats_2" element={<Seats2></Seats2>} />
          <Route path="/seats_3" element={<Seats3></Seats3>} />
          <Route path="/seats_4" element={<Seats4></Seats4>} />
          <Route path="/seats_5" element={<Seats5></Seats5>} />
          <Route path="/seats_6" element={<Seats6></Seats6>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App