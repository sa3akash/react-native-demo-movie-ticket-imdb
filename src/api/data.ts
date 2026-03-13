import {
  movieCastDetails,
  movieDetails,
  movieImages,
  movieVideos,
  personCredits,
  personDetails,
  nowPlayingMovies,
  popularMovies,
  searchMovies,
  similarMovies,
  trandingMovies,
  upcomingMovies,
} from './apiCall';

export const getNowPlayingMoviesList = async () => {
  return new Promise<any>((resolve, reject) => {
    fetch(nowPlayingMovies)
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getUpcomingMoviesList = async () => {
  return new Promise<any>((resolve, reject) => {
    fetch(upcomingMovies)
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getPopularMoviesList = async () => {
  return new Promise<any>((resolve, reject) => {
    fetch(popularMovies)
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getTrandingMoviesList = async () => {
  return new Promise<any>((resolve, reject) => {
    fetch(trandingMovies)
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getMovieDetailsList = async (id: number) => {
  return new Promise<any>((resolve, reject) => {
    fetch(movieDetails(id))
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getMovieCastDetailsList = async (id: number) => {
  return new Promise<any>((resolve, reject) => {
    fetch(movieCastDetails(id))
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getSimilarMoviesList = async (id: number) => {
  return new Promise<any>((resolve, reject) => {
    fetch(similarMovies(id))
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getMovieImagesList = async (id: number) => {
  return new Promise<any>((resolve, reject) => {
    fetch(movieImages(id))
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getMovieVideosList = async (id: number) => {
  return new Promise<any>((resolve, reject) => {
    fetch(movieVideos(id))
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getPersonDetailsList = async (id: number) => {
  return new Promise<any>((resolve, reject) => {
    fetch(personDetails(id))
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const getPersonCreditsList = async (id: number) => {
  return new Promise<any>((resolve, reject) => {
    fetch(personCredits(id))
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

export const searchMoviesList = async (id: string) => {
  return new Promise<any>((resolve, reject) => {
    fetch(searchMovies(id))
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};