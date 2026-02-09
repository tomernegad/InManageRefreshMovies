import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { getMovie } from "./services/MovieApi";
import { Link } from "react-router-dom";
import './MovieDetail.css';

export default function MovieDetail()
{
    const {id} = useParams();
    const [movie,setMovie] = useState(null);

    useEffect(()=>{
        getMovie(id).then((movieData) => {setMovie(movieData)})
    },[id]);

    if(!movie)
    {
        return <div>Loading</div>
    }

    return(
        <div className="detail-container">
            <Link to="/">Back to Movies</Link>
            <div className="detail-content">
            <h1>{movie.title}</h1>
            <img src={movie.image} alt={movie.title} className="detial-img" />
            <p>{movie.description}</p>
            <p>Director: {movie.director}</p>
            <p>Rating: {movie.rating}</p>
            </div>
           
        </div>
    )
}