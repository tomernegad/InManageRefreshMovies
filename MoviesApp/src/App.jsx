import { useEffect } from 'react'
import './App.css'
import { getMovies } from './services/MovieApi'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Home from './Home'
import MovieDetail from './MovieDetail'

function App() {
 
  useEffect(()=>{
    getMovies().then(data => console.log("getmovies result:",data)).catch(err => console.error("error:",err));
  },[])
  
  return (
  <Router>
    <div className='App'>
    <Routes>   
      <Route  path="/" element={<Home/>} />
      <Route  path="/movies/:id" element={<MovieDetail/>} />
    </Routes>
    </div>
  </Router>
  )
}

export default App
