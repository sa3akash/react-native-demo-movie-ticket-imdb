import * as API from './apiCall';

const fetchData = async (url: string) => {
  return new Promise<any>((resolve, reject) => {
    fetch(url)
      .then(response => response.json())
      .then(json => resolve(json))
      .catch(error => reject(error));
  });
};

// Configuration
export const getConfigurationDetails = () => fetchData(API.configurationDetails);
export const getConfigurationCountries = () => fetchData(API.configurationCountries);
export const getConfigurationJobs = () => fetchData(API.configurationJobs);
export const getConfigurationLanguages = () => fetchData(API.configurationLanguages);
export const getConfigurationPrimaryTranslations = () => fetchData(API.configurationPrimaryTranslations);
export const getConfigurationTimezones = () => fetchData(API.configurationTimezones);

// Certifications
export const getMovieCertifications = () => fetchData(API.movieCertifications);
export const getTVCertifications = () => fetchData(API.tvCertifications);

// Collections
export const getCollectionDetails = (id: number) => fetchData(API.collectionDetails(id));
export const getCollectionImages = (id: number) => fetchData(API.collectionImages(id));
export const getCollectionTranslations = (id: number) => fetchData(API.collectionTranslations(id));

// Companies
export const getCompanyDetails = (id: number) => fetchData(API.companyDetails(id));
export const getCompanyAlternativeNames = (id: number) => fetchData(API.companyAlternativeNames(id));
export const getCompanyImages = (id: number) => fetchData(API.companyImages(id));

// Movies
export const getNowPlayingMoviesList = () => fetchData(API.nowPlayingMovies);
export const getUpcomingMoviesList = () => fetchData(API.upcomingMovies);
export const getPopularMoviesList = () => fetchData(API.popularMovies);
export const getTopRatedMoviesList = () => fetchData(API.topRatedMovies);
export const getTrendingMoviesList = (t: 'day' | 'week' = 'day') => fetchData(API.trendingMovies(t));
export const getMovieDetailsList = (id: number) => fetchData(API.movieDetails(id));
export const getMovieCastDetailsList = (id: number) => fetchData(API.movieCastDetails(id));
export const getSimilarMoviesList = (id: number) => fetchData(API.similarMovies(id));
export const getMovieImagesList = (id: number) => fetchData(API.movieImages(id));
export const getMovieVideosList = (id: number) => fetchData(API.movieVideos(id));
export const getMovieAccountStates = (id: number) => fetchData(API.movieAccountStates(id));
export const movieAlternativeTitles = (id: number) => fetchData(API.movieAlternativeTitles(id));
export const getMovieChanges = (id: number) => fetchData(API.movieChanges(id));
export const getMovieExternalIds = (id: number) => fetchData(API.movieExternalIds(id));
export const getMovieKeywordsList = (id: number) => fetchData(API.movieKeywords(id));
export const getMovieLatest = () => fetchData(API.movieLatest);
export const getMovieLists = (id: number) => fetchData(API.movieLists(id));
export const getMovieRecommendations = (id: number) => fetchData(API.movieRecommendations(id));
export const getMovieReleaseDates = (id: number) => fetchData(API.movieReleaseDates(id));
export const getMovieReviews = (id: number) => fetchData(API.movieReviews(id));
export const getMovieTranslations = (id: number) => fetchData(API.movieTranslations(id));
export const getMovieWatchProvidersList = (id: number) => fetchData(API.movieWatchProviders(id));

// TV
export const getAiringTodayTVList = () => fetchData(API.airingTodayTV);
export const getOnTheAirTVList = () => fetchData(API.onTheAirTV);
export const getPopularTVList = () => fetchData(API.popularTV);
export const getTopRatedTVList = () => fetchData(API.topRatedTV);
export const getTrendingTVList = (t: 'day' | 'week' = 'day') => fetchData(API.trendingTV(t));
export const getTVDetailsList = (id: number) => fetchData(API.tvDetails(id));
export const getTVCastDetailsList = (id: number) => fetchData(API.tvCastDetails(id));
export const getSimilarTVList = (id: number) => fetchData(API.similarTV(id));
export const getTVImagesList = (id: number) => fetchData(API.tvImages(id));
export const getTVVideosList = (id: number) => fetchData(API.tvVideos(id));
export const getTVAccountStates = (id: number) => fetchData(API.tvAccountStates(id));
export const getTVAggregateCredits = (id: number) => fetchData(API.tvAggregateCredits(id));
export const getTVAlternativeTitles = (id: number) => fetchData(API.tvAlternativeTitles(id));
export const getTVChanges = (id: number) => fetchData(API.tvChanges(id));
export const getTVContentRatings = (id: number) => fetchData(API.tvContentRatings(id));
export const getTVEpisodeGroups = (id: number) => fetchData(API.tvEpisodeGroups(id));
export const getTVExternalIds = (id: number) => fetchData(API.tvExternalIds(id));
export const getTVKeywords = (id: number) => fetchData(API.tvKeywords(id));
export const getTVLatest = () => fetchData(API.tvLatest);
export const getTVLists = (id: number) => fetchData(API.tvLists(id));
export const getTVRecommendations = (id: number) => fetchData(API.tvRecommendations(id));
export const getTVReviews = (id: number) => fetchData(API.tvReviews(id));
export const getTVScreenedTheatrically = (id: number) => fetchData(API.tvScreenedTheatrically(id));
export const getTVWatchProvidersList = (id: number) => fetchData(API.tvWatchProviders(id));

// Seasons & Episodes
export const getTVSeasonDetailsList = (tvId: number, s: number) => fetchData(API.tvSeasonDetails(tvId, s));
export const getTVEpisodeDetailsList = (tvId: number, s: number, e: number) => fetchData(API.tvEpisodeDetails(tvId, s, e));
export const getTVEpisodeAccountStates = (tvId: number, s: number, e: number) => fetchData(API.tvEpisodeAccountStates(tvId, s, e));
export const getTVEpisodeChanges = (eId: number) => fetchData(API.tvEpisodeChanges(eId));
export const getTVEpisodeCredits = (tvId: number, s: number, e: number) => fetchData(API.tvEpisodeCredits(tvId, s, e));
export const getTVEpisodeExternalIds = (tvId: number, s: number, e: number) => fetchData(API.tvEpisodeExternalIds(tvId, s, e));
export const getTVEpisodeImages = (tvId: number, s: number, e: number) => fetchData(API.tvEpisodeImages(tvId, s, e));
export const getTVEpisodeTranslations = (tvId: number, s: number, e: number) => fetchData(API.tvEpisodeTranslations(tvId, s, e));
export const getTVEpisodeVideos = (tvId: number, s: number, e: number) => fetchData(API.tvEpisodeVideos(tvId, s, e));
export const getTVEpisodeGroupDetails = (id: string) => fetchData(API.tvEpisodeGroupDetails(id));

// People
export const getPersonDetailsList = (id: number) => fetchData(API.personDetails(id));
export const getPersonCreditsList = (id: number) => fetchData(API.personCredits(id));
export const getPersonChanges = (id: number) => fetchData(API.personChanges(id));
export const getPersonExternalIds = (id: number) => fetchData(API.personExternalIds(id));
export const getPersonImages = (id: number) => fetchData(API.personImages(id));
export const getPersonLatest = () => fetchData(API.personLatest);
export const getPersonMovieCredits = (id: number) => fetchData(API.personMovieCredits(id));
export const getPersonTVCredits = (id: number) => fetchData(API.personTVCredits(id));
export const getPersonTaggedImages = (id: number) => fetchData(API.personTaggedImages(id));
export const getPersonTranslations = (id: number) => fetchData(API.personTranslations(id));
export const getPopularPeopleList = () => fetchData(API.popularPeople);

// Search
export const searchMoviesList = (q: string) => fetchData(API.searchMovies(q));
export const searchCollectionsList = (q: string) => fetchData(API.searchCollections(q));
export const searchCompaniesList = (q: string) => fetchData(API.searchCompanies(q));
export const searchKeywordsList = (q: string) => fetchData(API.searchKeywords(q));
export const searchMultiList = (q: string) => fetchData(API.searchMulti(q));
export const searchPeopleList = (q: string) => fetchData(API.searchPeople(q));
export const searchTVList = (q: string) => fetchData(API.searchTV(q));

// Trending All
export const getTrendingAllList = (t: 'day' | 'week' = 'day') => fetchData(API.trendingAll(t));
export const getTrendingPeopleList = (t: 'day' | 'week' = 'day') => fetchData(API.trendingPeople(t));

// Find
export const findByIdList = (id: string, source: string) => fetchData(API.findById(id, source));

// Guest Session
export const getGuestSessionRatedMovies = (id: string) => fetchData(API.guestSessionRatedMovies(id));
export const getGuestSessionRatedTV = (id: string) => fetchData(API.guestSessionRatedTV(id));
export const getGuestSessionRatedTVEpisodes = (id: string) => fetchData(API.guestSessionRatedTVEpisodes(id));

// Keywords
export const getKeywordDetails = (id: number) => fetchData(API.keywordDetails(id));
export const getKeywordMovies = (id: number) => fetchData(API.keywordMovies(id));

// Lists
export const getListDetails = (id: string) => fetchData(API.listDetails(id));
export const getListCheckItemStatus = (id: string, mId: number) => fetchData(API.listCheckItemStatus(id, mId));

// Networks
export const getNetworkDetails = (id: number) => fetchData(API.networkDetails(id));
export const getNetworkAlternativeNames = (id: number) => fetchData(API.networkAlternativeNames(id));
export const getNetworkImages = (id: number) => fetchData(API.networkImages(id));

// Reviews
export const getReviewDetails = (id: string) => fetchData(API.reviewDetails(id));

// Global Watch Providers
export const getWatchProvidersRegions = () => fetchData(API.watchProvidersRegions);
export const getWatchProvidersMovie = () => fetchData(API.watchProvidersMovie);
export const getWatchProvidersTV = () => fetchData(API.watchProvidersTV);

// Genres & Discovery
export const getMovieGenresList = () => fetchData(API.movieGenres);
export const getTVGenresList = () => fetchData(API.tvGenres);
export const discoverMoviesList = (genreId?: number) => fetchData(API.discoverMovies(genreId));
export const discoverTVList = (genreId?: number) => fetchData(API.discoverTV(genreId));