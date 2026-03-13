import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import {
  getNowPlayingMoviesList,
  getPopularMoviesList,
  getTrendingMoviesList,
  getUpcomingMoviesList,
  getAiringTodayTVList,
  getOnTheAirTVList,
  getPopularTVList,
  getTrendingTVList,
  getTopRatedMoviesList,
  getTopRatedTVList,
  getMovieGenresList,
  getTVGenresList,
  discoverMoviesList,
  discoverTVList,
} from '../api/data';
import { COLORS, SPACING, FONTFAMILY, FONTSIZE } from '../themes/theme';
import InputHeader from '../components/InputHeader';
import { useNavigation } from '@react-navigation/native';
import HomeHeader from '../components/HomeHeader';
import MovieSection from '../components/MovieSection';
import GenreFilter from '../components/GenreFilter';
import HomeSkeleton from '../components/HomeSkeleton';
import CategoryHeader from '../components/CategoryHeader';

const HomeScreen = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [category, setCategory] = useState<'movie' | 'tv'>('movie');
  const [trendingTime, setTrendingTime] = useState<'day' | 'week'>('day');

  // Core Lists
  const [heroList, setHeroList] = useState<any>([]);
  const [popularList, setPopularList] = useState<any>([]);
  const [trendingList, setTrendingList] = useState<any>([]);
  const [topRatedList, setTopRatedList] = useState<any>([]);
  const [upcomingList, setUpcomingList] = useState<any>([]);

  // Genre Lists (Expansion)
  const [actionList, setActionList] = useState<any>([]);
  const [animationList, setAnimationList] = useState<any>([]);
  const [comedyList, setComedyList] = useState<any>([]);
  const [dramaList, setDramaList] = useState<any>([]);
  const [horrorList, setHorrorList] = useState<any>([]);
  const [sciFiList, setSciFiList] = useState<any>([]);
  const [docList, setDocList] = useState<any>([]);
  const [mysteryList, setMysteryList] = useState<any>([]);

  // Discovery / Genre Filter
  const [genres, setGenres] = useState<any>([]);
  const [selectedGenre, setSelectedGenre] = useState<number>(0);
  const [discoverList, setDiscoverList] = useState<any>([]);
  const [loadingDiscover, setLoadingDiscover] = useState(false);

  const navigation: any = useNavigation();

  const fetchDataBatch1 = useCallback(async (type: 'movie' | 'tv') => {
    try {
      const isMovie = type === 'movie';
      const [hero, genreData] = await Promise.all([
        isMovie ? getNowPlayingMoviesList() : getAiringTodayTVList(),
        isMovie ? getMovieGenresList() : getTVGenresList(),
      ]);
      setHeroList(hero.results);
      setGenres([{ id: 0, name: 'All' }, ...genreData.genres]);
      return true;
    } catch (error) {
      console.error('Error in fetchDataBatch1', error);
      return false;
    }
  }, []);

  const fetchDataBatch2 = useCallback(async (type: 'movie' | 'tv', timeWindow: 'day' | 'week') => {
    try {
      const isMovie = type === 'movie';
      
      // Batch execute all core and genre-specific requests
      const [
        popular, trending, topRated, upcoming,
        action, animation, comedy, drama, horror, scifi, doc, mystery
      ] = await Promise.all([
        isMovie ? getPopularMoviesList() : getPopularTVList(),
        isMovie ? getTrendingMoviesList(timeWindow) : getTrendingTVList(timeWindow),
        isMovie ? getTopRatedMoviesList() : getTopRatedTVList(),
        isMovie ? getUpcomingMoviesList() : getOnTheAirTVList(),
        // Genre Discovery
        isMovie ? discoverMoviesList(28) : discoverTVList(10759),
        isMovie ? discoverMoviesList(16) : discoverTVList(16),
        isMovie ? discoverMoviesList(35) : discoverTVList(35),
        isMovie ? discoverMoviesList(18) : discoverTVList(18),
        isMovie ? discoverMoviesList(27) : discoverTVList(80), // Thriller/Crime for TV
        isMovie ? discoverMoviesList(878) : discoverTVList(10765),
        isMovie ? discoverMoviesList(99) : discoverTVList(99),
        isMovie ? discoverMoviesList(9648) : discoverTVList(9648),
      ]);

      setPopularList(popular.results);
      setTrendingList(trending.results);
      setTopRatedList(topRated.results);
      setUpcomingList(upcoming.results);
      
      setActionList(action.results);
      setAnimationList(animation.results);
      setComedyList(comedy.results);
      setDramaList(drama.results);
      setHorrorList(horror.results);
      setSciFiList(scifi.results);
      setDocList(doc.results);
      setMysteryList(mystery.results);
      
      return true;
    } catch (error) {
      console.error('Error in fetchDataBatch2', error);
      return false;
    }
  }, []);

  const fetchDiscovery = useCallback(
    async (genreId: number, type: 'movie' | 'tv') => {
      setLoadingDiscover(true);
      try {
        const isMovie = type === 'movie';
        const data = isMovie
          ? await discoverMoviesList(genreId === 0 ? undefined : genreId)
          : await discoverTVList(genreId === 0 ? undefined : genreId);
        setDiscoverList(data.results);
      } catch (error) {
        console.error('Error in fetchDiscovery', error);
      } finally {
        setLoadingDiscover(false);
      }
    },
    [],
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDataBatch1(category);
    await fetchDataBatch2(category, trendingTime);
    await fetchDiscovery(selectedGenre, category);
    setRefreshing(false);
  };

  useEffect(() => {
    (async () => {
      if (heroList.length === 0) {
        setLoading(true);
      } else {
        setLoadingDiscover(true);
      }

      // 1. Prioritize Hero set (Fast feedback)
      await fetchDataBatch1(category);
      setLoading(false);

      // 2. Load the rest in background (The "Big App" experience)
      await Promise.all([
        fetchDataBatch2(category, trendingTime),
        fetchDiscovery(selectedGenre, category),
      ]);
      
      setLoadingDiscover(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, trendingTime, fetchDataBatch1, fetchDataBatch2]);

  useEffect(() => {
    fetchDiscovery(selectedGenre, category);
  }, [selectedGenre, category, fetchDiscovery]);

  const searchMovies = (search: string) => {
    navigation.navigate('Search', { search });
  };

  if (loading) {
    return <HomeSkeleton />;
  }

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <HomeHeader
        selectedCategory={category}
        onSelectCategory={(cat: any) => {
          setCategory(cat);
          setHeroList([]); 
          setSelectedGenre(0);
        }}
      />

      <ScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.Orange}
          />
        }
      >
        <View style={styles.inputHeaderContainer}>
          <InputHeader searchHandler={searchMovies} />
        </View>

        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onSelectGenre={setSelectedGenre}
        />

        {/* 1. Hero Section */}
        {heroList.length === 0 ? (
          <View style={styles.sectionLoader}>
            <ActivityIndicator size="small" color={COLORS.Orange} />
          </View>
        ) : (
          <MovieSection
            title={category === 'movie' ? 'Now Playing' : 'Airing Today'}
            data={heroList}
            type="hero"
            category={category}
            navigation={navigation}
          />
        )}

        {/* 2. Dynamic Discovery */}
        {selectedGenre !== 0 &&
          (loadingDiscover ? (
            <View style={styles.discoveryLoading}>
              <ActivityIndicator size="small" color={COLORS.Orange} />
            </View>
          ) : (
            <MovieSection
              title={`Discover ${
                genres.find((g: any) => g.id === selectedGenre)?.name
              }`}
              data={discoverList}
              type="sub"
              category={category}
              navigation={navigation}
            />
          ))}

        {/* 3. Trending Section */}
        <View style={styles.trendingHeaderControl}>
          <CategoryHeader title={category === 'movie' ? 'Trending' : 'Trending Shows'} />
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              onPress={() => setTrendingTime('day')}
              style={[
                styles.toggleBtn,
                trendingTime === 'day' ? styles.activeToggle : {},
              ]}
            >
              <Text
                style={[
                  styles.toggleText,
                  trendingTime === 'day' ? styles.activeToggleText : {},
                ]}
              >
                Day
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setTrendingTime('week')}
              style={[
                styles.toggleBtn,
                trendingTime === 'week' ? styles.activeToggle : {},
              ]}
            >
              <Text
                style={[
                  styles.toggleText,
                  trendingTime === 'week' ? styles.activeToggleText : {},
                ]}
              >
                Week
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <MovieSection
            title=""
            hideHeader={true}
            data={trendingList}
            type="sub"
            category={category}
            navigation={navigation}
        />

        {/* 4. Action */}
        <MovieSection
            title={category === 'movie' ? 'Action Packed' : 'Action & Adventure'}
            data={actionList}
            type="sub"
            category={category}
            navigation={navigation}
        />

        {/* 5. Animation */}
        <MovieSection
            title="Animated World"
            data={animationList}
            type="sub"
            category={category}
            navigation={navigation}
        />

        {/* 6. Comedy */}
        <MovieSection
            title="Laugh Out Loud"
            data={comedyList}
            type="sub"
            category={category}
            navigation={navigation}
        />

        {/* 7. Top Rated */}
        <MovieSection
          title="Top Rated"
          data={topRatedList}
          type="sub"
          category={category}
          navigation={navigation}
        />

        {/* 8. Drama */}
        <MovieSection
            title="Emotional Dramas"
            data={dramaList}
            type="sub"
            category={category}
            navigation={navigation}
        />

        {/* 9. Horror / Suspense */}
        <MovieSection
            title={category === 'movie' ? 'Horror Movies' : 'Suspense & Crime'}
            data={horrorList}
            type="sub"
            category={category}
            navigation={navigation}
        />

        {/* 10. Sci-Fi & Fantasy */}
        <MovieSection
            title="Other Worlds"
            data={sciFiList}
            type="sub"
            category={category}
            navigation={navigation}
        />

        {/* 11. Documentary */}
        <MovieSection
            title="Real Stories"
            data={docList}
            type="sub"
            category={category}
            navigation={navigation}
        />

        {/* 12. Mystery */}
        <MovieSection
            title="Hidden Mysteries"
            data={mysteryList}
            type="sub"
            category={category}
            navigation={navigation}
        />

        {/* 13. Popular */}
        <MovieSection
          title={category === 'movie' ? 'Popular' : 'Popular Series'}
          data={popularList}
          type="sub"
          category={category}
          navigation={navigation}
        />

        {/* 14. Upcoming / On Air */}
        <MovieSection
          title={category === 'movie' ? 'Upcoming' : 'On The Air'}
          data={upcomingList}
          type="sub"
          category={category}
          navigation={navigation}
        />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  scrollViewContainer: {
    paddingBottom: SPACING.space_36,
  },
  inputHeaderContainer: {
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_28,
  },
  discoveryLoading: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionLoader: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendingHeaderControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: SPACING.space_36,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.Grey,
    borderRadius: SPACING.space_20,
    padding: 3,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  toggleBtn: {
    paddingHorizontal: SPACING.space_15,
    paddingVertical: SPACING.space_4,
    borderRadius: SPACING.space_20,
  },
  activeToggle: {
    backgroundColor: COLORS.Orange,
    elevation: 5,
    shadowColor: COLORS.Orange,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
  },
  toggleText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA32,
  },
  activeToggleText: {
    color: COLORS.White,
  },
});
