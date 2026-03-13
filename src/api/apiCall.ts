const apikey: string = 'fb9e9bb4aae73b6d58e4ebf25c20febc';
export const baseImagePath = (size: string, path: string) => {
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

// Configuration
export const configurationDetails = `https://api.themoviedb.org/3/configuration?api_key=${apikey}`;
export const configurationCountries = `https://api.themoviedb.org/3/configuration/countries?api_key=${apikey}`;
export const configurationJobs = `https://api.themoviedb.org/3/configuration/jobs?api_key=${apikey}`;
export const configurationLanguages = `https://api.themoviedb.org/3/configuration/languages?api_key=${apikey}`;
export const configurationPrimaryTranslations = `https://api.themoviedb.org/3/configuration/primary_translations?api_key=${apikey}`;
export const configurationTimezones = `https://api.themoviedb.org/3/configuration/timezones?api_key=${apikey}`;

// Certifications
export const movieCertifications = `https://api.themoviedb.org/3/certification/movie/list?api_key=${apikey}`;
export const tvCertifications = `https://api.themoviedb.org/3/certification/tv/list?api_key=${apikey}`;

// Collections
export const collectionDetails = (id: number) => `https://api.themoviedb.org/3/collection/${id}?api_key=${apikey}`;
export const collectionImages = (id: number) => `https://api.themoviedb.org/3/collection/${id}/images?api_key=${apikey}`;
export const collectionTranslations = (id: number) => `https://api.themoviedb.org/3/collection/${id}/translations?api_key=${apikey}`;

// Companies
export const companyDetails = (id: number) => `https://api.themoviedb.org/3/company/${id}?api_key=${apikey}`;
export const companyAlternativeNames = (id: number) => `https://api.themoviedb.org/3/company/${id}/alternative_names?api_key=${apikey}`;
export const companyImages = (id: number) => `https://api.themoviedb.org/3/company/${id}/images?api_key=${apikey}`;
export const nowPlayingMovies: string = `https://api.themoviedb.org/3/movie/now_playing?api_key=${apikey}`;
export const upcomingMovies: string = `https://api.themoviedb.org/3/movie/upcoming?api_key=${apikey}`;
export const popularMovies: string = `https://api.themoviedb.org/3/movie/popular?api_key=${apikey}`;
export const topRatedMovies: string = `https://api.themoviedb.org/3/movie/top_rated?api_key=${apikey}`;
export const searchMovies = (keyword: string) => {
  return `https://api.themoviedb.org/3/search/movie?api_key=${apikey}&query=${keyword}`;
};
export const searchCollections = (q: string) => `https://api.themoviedb.org/3/search/collection?api_key=${apikey}&query=${q}`;
export const searchCompanies = (q: string) => `https://api.themoviedb.org/3/search/company?api_key=${apikey}&query=${q}`;
export const searchKeywords = (q: string) => `https://api.themoviedb.org/3/search/keyword?api_key=${apikey}&query=${q}`;
export const searchMulti = (q: string) => `https://api.themoviedb.org/3/search/multi?api_key=${apikey}&query=${q}`;
export const searchPeople = (q: string) => `https://api.themoviedb.org/3/search/person?api_key=${apikey}&query=${q}`;
export const popularPeople = `https://api.themoviedb.org/3/person/popular?api_key=${apikey}`;
export const searchTV = (q: string) => `https://api.themoviedb.org/3/search/tv?api_key=${apikey}&query=${q}`;

// Find
export const findById = (id: string, source: string) => `https://api.themoviedb.org/3/find/${id}?api_key=${apikey}&external_source=${source}`;

// Guest Session
export const guestSessionRatedMovies = (id: string) => `https://api.themoviedb.org/3/guest_session/${id}/rated/movies?api_key=${apikey}`;
export const guestSessionRatedTV = (id: string) => `https://api.themoviedb.org/3/guest_session/${id}/rated/tv?api_key=${apikey}`;
export const guestSessionRatedTVEpisodes = (id: string) => `https://api.themoviedb.org/3/guest_session/${id}/rated/tv/episodes?api_key=${apikey}`;

// Keywords
export const keywordDetails = (id: number) => `https://api.themoviedb.org/3/keyword/${id}?api_key=${apikey}`;
export const keywordMovies = (id: number) => `https://api.themoviedb.org/3/keyword/${id}/movies?api_key=${apikey}`;

// Lists
export const listDetails = (id: string) => `https://api.themoviedb.org/3/list/${id}?api_key=${apikey}`;
export const listCheckItemStatus = (id: string, mId: number) => `https://api.themoviedb.org/3/list/${id}/item_status?api_key=${apikey}&movie_id=${mId}`;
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

// More Movie Details
export const movieAccountStates = (id: number) => `https://api.themoviedb.org/3/movie/${id}/account_states?api_key=${apikey}`;
export const movieAlternativeTitles = (id: number) => `https://api.themoviedb.org/3/movie/${id}/alternative_titles?api_key=${apikey}`;
export const movieChanges = (id: number) => `https://api.themoviedb.org/3/movie/${id}/changes?api_key=${apikey}`;
export const movieExternalIds = (id: number) => `https://api.themoviedb.org/3/movie/${id}/external_ids?api_key=${apikey}`;
export const movieKeywords = (id: number) => `https://api.themoviedb.org/3/movie/${id}/keywords?api_key=${apikey}`;
export const movieLatest = `https://api.themoviedb.org/3/movie/latest?api_key=${apikey}`;
export const movieLists = (id: number) => `https://api.themoviedb.org/3/movie/${id}/lists?api_key=${apikey}`;
export const movieRecommendations = (id: number) => `https://api.themoviedb.org/3/movie/${id}/recommendations?api_key=${apikey}`;
export const movieReleaseDates = (id: number) => `https://api.themoviedb.org/3/movie/${id}/release_dates?api_key=${apikey}`;
export const movieReviews = (id: number) => `https://api.themoviedb.org/3/movie/${id}/reviews?api_key=${apikey}`;
export const movieTranslations = (id: number) => `https://api.themoviedb.org/3/movie/${id}/translations?api_key=${apikey}`;

// People
export const personDetails = (id: number) => {
  return `https://api.themoviedb.org/3/person/${id}?api_key=${apikey}`;
};
export const personCredits = (id: number) => {
  return `https://api.themoviedb.org/3/person/${id}/combined_credits?api_key=${apikey}`;
};
export const personChanges = (id: number) => `https://api.themoviedb.org/3/person/${id}/changes?api_key=${apikey}`;
export const personExternalIds = (id: number) => `https://api.themoviedb.org/3/person/${id}/external_ids?api_key=${apikey}`;
export const personImages = (id: number) => `https://api.themoviedb.org/3/person/${id}/images?api_key=${apikey}`;
export const personLatest = `https://api.themoviedb.org/3/person/latest?api_key=${apikey}`;
export const personMovieCredits = (id: number) => `https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=${apikey}`;
export const personTVCredits = (id: number) => `https://api.themoviedb.org/3/person/${id}/tv_credits?api_key=${apikey}`;
export const personTaggedImages = (id: number) => `https://api.themoviedb.org/3/person/${id}/tagged_images?api_key=${apikey}`;
export const personTranslations = (id: number) => `https://api.themoviedb.org/3/person/${id}/translations?api_key=${apikey}`;

// Networks
export const networkDetails = (id: number) => `https://api.themoviedb.org/3/network/${id}?api_key=${apikey}`;
export const networkAlternativeNames = (id: number) => `https://api.themoviedb.org/3/network/${id}/alternative_names?api_key=${apikey}`;
export const networkImages = (id: number) => `https://api.themoviedb.org/3/network/${id}/images?api_key=${apikey}`;

// Reviews
export const reviewDetails = (id: string) => `https://api.themoviedb.org/3/review/${id}?api_key=${apikey}`;


export const trendingMovies = (timeWindow: 'day' | 'week') => {
  return `https://api.themoviedb.org/3/trending/movie/${timeWindow}?api_key=${apikey}`;
};

// TV Endpoints
export const airingTodayTV = `https://api.themoviedb.org/3/tv/airing_today?api_key=${apikey}`;
export const onTheAirTV = `https://api.themoviedb.org/3/tv/on_the_air?api_key=${apikey}`;
export const popularTV = `https://api.themoviedb.org/3/tv/popular?api_key=${apikey}`;
export const topRatedTV = `https://api.themoviedb.org/3/tv/top_rated?api_key=${apikey}`;
export const trendingTV = (timeWindow: 'day' | 'week') => {
  return `https://api.themoviedb.org/3/trending/tv/${timeWindow}?api_key=${apikey}`;
};

// Trending expanded
export const trendingAll = (t: 'day' | 'week') => `https://api.themoviedb.org/3/trending/all/${t}?api_key=${apikey}`;
export const trendingPeople = (t: 'day' | 'week') => `https://api.themoviedb.org/3/trending/person/${t}?api_key=${apikey}`;

export const tvDetails = (id: number) => {
  return `https://api.themoviedb.org/3/tv/${id}?api_key=${apikey}`;
};
export const tvCastDetails = (id: number) => {
  return `https://api.themoviedb.org/3/tv/${id}/credits?api_key=${apikey}`;
};
export const similarTV = (id: number) => {
  return `https://api.themoviedb.org/3/tv/${id}/similar?api_key=${apikey}`;
};
export const tvImages = (id: number) => {
  return `https://api.themoviedb.org/3/tv/${id}/images?api_key=${apikey}`;
};
export const tvVideos = (id: number) => {
  return `https://api.themoviedb.org/3/tv/${id}/videos?api_key=${apikey}`;
};

// More TV Details
export const tvAccountStates = (id: number) => `https://api.themoviedb.org/3/tv/${id}/account_states?api_key=${apikey}`;
export const tvAggregateCredits = (id: number) => `https://api.themoviedb.org/3/tv/${id}/aggregate_credits?api_key=${apikey}`;
export const tvAlternativeTitles = (id: number) => `https://api.themoviedb.org/3/tv/${id}/alternative_titles?api_key=${apikey}`;
export const tvChanges = (id: number) => `https://api.themoviedb.org/3/tv/${id}/changes?api_key=${apikey}`;
export const tvContentRatings = (id: number) => `https://api.themoviedb.org/3/tv/${id}/content_ratings?api_key=${apikey}`;
export const tvEpisodeGroups = (id: number) => `https://api.themoviedb.org/3/tv/${id}/episode_groups?api_key=${apikey}`;
export const tvExternalIds = (id: number) => `https://api.themoviedb.org/3/tv/${id}/external_ids?api_key=${apikey}`;
export const tvKeywords = (id: number) => `https://api.themoviedb.org/3/tv/${id}/keywords?api_key=${apikey}`;
export const tvLatest = `https://api.themoviedb.org/3/tv/latest?api_key=${apikey}`;
export const tvLists = (id: number) => `https://api.themoviedb.org/3/tv/${id}/lists?api_key=${apikey}`;
export const tvRecommendations = (id: number) => `https://api.themoviedb.org/3/tv/${id}/recommendations?api_key=${apikey}`;
export const tvReviews = (id: number) => `https://api.themoviedb.org/3/tv/${id}/reviews?api_key=${apikey}`;
export const tvScreenedTheatrically = (id: number) => `https://api.themoviedb.org/3/tv/${id}/screened_theatrically?api_key=${apikey}`;

// Season & Episode Endpoints
export const tvSeasonDetails = (tvId: number, seasonNumber: number) => {
  return `https://api.themoviedb.org/3/tv/${tvId}/season/${seasonNumber}?api_key=${apikey}`;
};
export const tvEpisodeDetails = (tvId: number, seasonNumber: number, episodeNumber: number) => {
  return `https://api.themoviedb.org/3/tv/${tvId}/season/${seasonNumber}/episode/${episodeNumber}?api_key=${apikey}`;
};

// Episode-specific
export const tvEpisodeAccountStates = (tvId: number, s: number, e: number) => `https://api.themoviedb.org/3/tv/${tvId}/season/${s}/episode/${e}/account_states?api_key=${apikey}`;
export const tvEpisodeChanges = (eId: number) => `https://api.themoviedb.org/3/tv/episode/${eId}/changes?api_key=${apikey}`;
export const tvEpisodeCredits = (tvId: number, s: number, e: number) => `https://api.themoviedb.org/3/tv/${tvId}/season/${s}/episode/${e}/credits?api_key=${apikey}`;
export const tvEpisodeExternalIds = (tvId: number, s: number, e: number) => `https://api.themoviedb.org/3/tv/${tvId}/season/${s}/episode/${e}/external_ids?api_key=${apikey}`;
export const tvEpisodeImages = (tvId: number, s: number, e: number) => `https://api.themoviedb.org/3/tv/${tvId}/season/${s}/episode/${e}/images?api_key=${apikey}`;
export const tvEpisodeTranslations = (tvId: number, s: number, e: number) => `https://api.themoviedb.org/3/tv/${tvId}/season/${s}/episode/${e}/translations?api_key=${apikey}`;
export const tvEpisodeVideos = (tvId: number, s: number, e: number) => `https://api.themoviedb.org/3/tv/${tvId}/season/${s}/episode/${e}/videos?api_key=${apikey}`;

// Genre & Discovery Endpoints
export const movieGenres = `https://api.themoviedb.org/3/genre/movie/list?api_key=${apikey}`;
export const tvGenres = `https://api.themoviedb.org/3/genre/tv/list?api_key=${apikey}`;

// TV Episode Groups
export const tvEpisodeGroupDetails = (id: string) => `https://api.themoviedb.org/3/tv/episode_group/${id}?api_key=${apikey}`;

export const discoverMovies = (genreId?: number) => {
  return `https://api.themoviedb.org/3/discover/movie?api_key=${apikey}${genreId ? `&with_genres=${genreId}` : ''}`;
};
export const discoverTV = (genreId?: number) => {
  return `https://api.themoviedb.org/3/discover/tv?api_key=${apikey}${genreId ? `&with_genres=${genreId}` : ''}`;
};

// Watch Provider Endpoints
export const movieWatchProviders = (id: number) => {
  return `https://api.themoviedb.org/3/movie/${id}/watch/providers?api_key=${apikey}`;
};
export const tvWatchProviders = (id: number) => {
  return `https://api.themoviedb.org/3/tv/${id}/watch/providers?api_key=${apikey}`;
};

// Global Watch Providers
export const watchProvidersRegions = `https://api.themoviedb.org/3/watch/providers/regions?api_key=${apikey}`;
export const watchProvidersMovie = `https://api.themoviedb.org/3/watch/providers/movie?api_key=${apikey}`;
export const watchProvidersTV = `https://api.themoviedb.org/3/watch/providers/tv?api_key=${apikey}`;


