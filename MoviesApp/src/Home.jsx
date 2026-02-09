import { useEffect, useState } from "react"
import { getMovies } from "./services/MovieApi";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import './Home.css';

export default function Home()
{  
    const [allMovies,setAllMovies] = useState([]);
    const [search,setSearch] = useState("");

    useEffect(()=>{
        getMovies().then(setAllMovies)
    })

    const filterMovies = allMovies.filter(movie =>
         movie.title.toLowerCase().includes(search.toLocaleLowerCase()));

    return <div>
        <SearchBar search = {search} setSearch = {setSearch} />
        <div className="movies">
               {filterMovies.map((movie) => {
              return(
              <MovieCard key={movie.id} movie={movie} />
                    )
                })}
        </div>
    </div>
}