import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home_page/Home'
import Details from './pages/details_page/Details'
import Seats from './pages/seats_page/Seats'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home></Home>} />
          <Route path="/details" element={<Details></Details>} />
          <Route path="/seats" element={<Seats></Seats>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App