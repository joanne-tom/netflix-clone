const API_KEY = "d0e635e0e7b5394ff743d116909764c0";
const REGION = "US"; // Define the region
const NETFLIX_PROVIDER_ID = 8; // TMDB ID for Netflix
const requests = {
  fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
  fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_watch_providers=${NETFLIX_PROVIDER_ID}&watch_region=${REGION}`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US&with_watch_providers=${NETFLIX_PROVIDER_ID}&watch_region=${REGION}`,
  fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28&with_watch_providers=${NETFLIX_PROVIDER_ID}&watch_region=${REGION}`,
  fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35&with_watch_providers=${NETFLIX_PROVIDER_ID}&watch_region=${REGION}`,
  fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27&with_watch_providers=${NETFLIX_PROVIDER_ID}&watch_region=${REGION}`,
  fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749&with_watch_providers=${NETFLIX_PROVIDER_ID}&watch_region=${REGION}`,
  fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99&with_watch_providers=${NETFLIX_PROVIDER_ID}&watch_region=${REGION}`,
};
export default requests;
