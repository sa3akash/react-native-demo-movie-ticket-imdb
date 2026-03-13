import { nowPlayingMovies, popularMovies, upcomingMovies } from './apiCall';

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
