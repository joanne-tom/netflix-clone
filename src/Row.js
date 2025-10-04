// rfce gives a boilerplate for react functional component
import React, { useState, useEffect } from "react";
//usestate is a react hook which stores the state for a short time, thats values before refreshed
import axios from "./axios";
import "./Row.css";
import Youtube from "react-youtube";
import movieTrailer from "movie-trailer";

const base_url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl, isLargeRow }) {
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results);
      return request;
    }
    fetchData();
  }, [fetchUrl]);

  const opts = {
    height: "390",
    width: "100%",
    playerVars: {
      //https://developers.google.com/youtube/player_parameters
      autoplay: 1,
    },
  };

  const handleClick = (movie) => {
    if (trailerUrl) {
      //means if video is playing
      setTrailerUrl("");
    } else {
      movieTrailer(movie?.name || movie.title || movie.original_name || "")
        .then((url) => {
          const urlParams = new URLSearchParams(new URL(url).search);
          //https://www.youtube.com/watch?v=XtMThy8QKqU  from here just the v=part is taken
          setTrailerUrl(urlParams.get("v"));
          // takes the part after = in v=..
        })
        .catch((error) => console.log(error));
    }
  };

  console.log(movies);
  //outside values need to be written in the dependency array [fetchUrl]
  //if [], run once when the row loads, and dont run again
  //if [movies], run every time when movies changes
  //a snippet of code which runs based on a specific condition/variable
  //when the row loads(thats trending now is shown), the useffect will run once
  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row_posters">
        {/* use className in react */}
        {/* several row_posters */}
        {movies.map((movie) => (
          <img
            key={movie.id}
            onClick={() => handleClick(movie)}
            className={`row_poster ${isLargeRow && "row_posterLarge"}`}
            // means if its large row, decalre className row_posterLarge(made larger using css)
            src={`${base_url}${
              isLargeRow ? movie.poster_path : movie.backdrop_path
              // displays poster name and pic for netflix orginals alone
            }`}
            alt={movie.name}
          />
        ))}
      </div>
      {trailerUrl && <Youtube videoId={trailerUrl} opts={opts} />}
      {/* means when we click trailerurl, show the video */}
    </div>
  );
}

export default Row;

//firebase login
//firebase init
//choose hosting
//type build when asked what to use as public directory
