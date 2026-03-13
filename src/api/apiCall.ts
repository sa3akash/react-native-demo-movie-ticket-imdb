const apikey: string = 'fb9e9bb4aae73b6d58e4ebf25c20febc';
export const baseImagePath = (size: string, path: string) => {
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
export const nowPlayingMovies: string = `https://api.themoviedb.org/3/movie/now_playing?api_key=${apikey}`;
export const upcomingMovies: string = `https://api.themoviedb.org/3/movie/upcoming?api_key=${apikey}`;
export const popularMovies: string = `https://api.themoviedb.org/3/movie/popular?api_key=${apikey}`;
export const searchMovies = (keyword: string) => {
  return `https://api.themoviedb.org/3/search/movie?api_key=${apikey}&query=${keyword}`;
};
export const movieDetails = (id: number) => {
  return `https://api.themoviedb.org/3/movie/${id}?api_key=${apikey}`;
};
export const movieCastDetails = (id: number) => {
  return `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${apikey}`;
};
export const similarMovies = (id: number) => {
  return `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${apikey}`;
};
export const movieImages = (id: number) => {
  return `https://api.themoviedb.org/3/movie/${id}/images?api_key=${apikey}`;
};
export const movieVideos = (id: number) => {
  return `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${apikey}`;
};
export const personDetails = (id: number) => {
  return `https://api.themoviedb.org/3/person/${id}?api_key=${apikey}`;
};
export const personCredits = (id: number) => {
  return `https://api.themoviedb.org/3/person/${id}/combined_credits?api_key=${apikey}`;
};


export const trandingMovies = `https://api.themoviedb.org/3/trending/movie/day?api_key=${apikey}`;


