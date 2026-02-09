const BASE_URL  = "https://ghibliapi.vercel.app/films"

export const getMovies = async () => {
    try
    {
        const response = await fetch(BASE_URL);
        const data = await response.json();
        return data.map( movie => ({
          id:movie.id,
          title:movie.title,
          image:movie.image,
          year:movie.release_date,
          rating:movie.rt_score
        }))
    }
    catch(err)
    {
        console.error("error:",err);
        return [];
    }
}

export const getMovie = async (id)=>{
    try{
        const response = await fetch(`https://ghibliapi.vercel.app/films/${id}`);
        const movie = await response.json();
        return {
            id: movie.id,
            title:movie.title,
            image:movie.image,
            description:movie.description,
            year:movie.release_date,
            director:movie.director,
            rating:movie.rt_score
        }
    }
    catch(err)
    {
        console.error("error:",err);
        return [];
    }
}
