import React, { useEffect, useState } from "react";
import axios from "./axios";
import requests from "./requests";
import "./Banner.css";

function Banner() {
  const [movie, setMovie] = useState([]);
  // stores the movie on the top which is being displayed at that exact moment. when refreshed this stores the next movie shown etc
  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.fetchNetflixOriginals);
      setMovie(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length)
          // makes sure a random movie is selected each time
          //  the results obtained back are given to setmovie which stores the state
        ]
      );
      console.log(request.data.results);
    }
    fetchData();
  }, []);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  // n is a number, it basically means to truncate the characters above n characters
  return (
    <header
      className="banner"
      style={{
        backgroundSize: "cover",
        backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
        backgroundPosition: "center center",
      }}
    >
      {/* styling background banner image */}
      <div className="banner_contents">
        <h1 className="banner_title">
          {movie?.title || movie?.name || movie?.original_name}
          {/* displays the title of the movie displayed on banner. Diff names means it could be stored any way. ? handles if no movie is obtained */}
          {/*title*/}
        </h1>
        <div className="banner_buttons">
          <button className="banner_button">Play</button>
          <button className="banner_button">My List</button>
        </div>
        {/*div 2 buttons play,my list*/}
        <h1 className="banner_description">{truncate(movie?.overview, 150)}</h1>
        {/*description*/}
      </div>
      <div className="banner--fadeBottom"></div>
    </header>
    // both header and div is needed for styling
  );
}

export default Banner;
