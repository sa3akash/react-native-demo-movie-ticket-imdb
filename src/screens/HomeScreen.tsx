import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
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
import { useNavigation } from '@react-navigation/native';
import HomeHeader from '../components/HomeHeader';
import MovieSection from '../components/MovieSection';
import GenreFilter from '../components/GenreFilter';
import HomeSkeleton from '../components/HomeSkeleton';
import CategoryHeader from '../components/CategoryHeader';
import FeaturedHero from '../components/FeaturedHero';
import QuickActionsBar from '../components/QuickActionsBar';
import AdBanner from '../components/AdBanner';
import NewsletterSection from '../components/NewsletterSection';
import LoyaltyCard from '../components/LoyaltyCard';
import TrailerSection from '../components/TrailerSection';
import NewsSection from '../components/NewsSection';
import SpotlightSection from '../components/SpotlightSection';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [category, setCategory] = useState<'movie' | 'tv'>('movie');
  const [trendingTime, setTrendingTime] = useState<'day' | 'week'>('day');

  // Loading States (Granular)
  const [loadingHero, setLoadingHero] = useState(true);
  const [loadingGenres, setLoadingGenres] = useState(true);
  const [loadingTrending, setLoadingTrending] = useState(true);
  const [loadingSections, setLoadingSections] = useState(true);
  const [loadingDiscover, setLoadingDiscover] = useState(false);

  // Data Lists
  const [heroList, setHeroList] = useState<any>([]);
  const [genres, setGenres] = useState<any>([]);
  const [trendingList, setTrendingList] = useState<any>([]);
  const [popularList, setPopularList] = useState<any>([]);
  const [topRatedList, setTopRatedList] = useState<any>([]);
  const [upcomingList, setUpcomingList] = useState<any>([]);

  const [actionList, setActionList] = useState<any>([]);
  const [animationList, setAnimationList] = useState<any>([]);
  const [comedyList, setComedyList] = useState<any>([]);
  const [dramaList, setDramaList] = useState<any>([]);
  const [horrorList, setHorrorList] = useState<any>([]);
  const [sciFiList, setSciFiList] = useState<any>([]);
  const [docList, setDocList] = useState<any>([]);
  const [mysteryList, setMysteryList] = useState<any>([]);

  const [selectedGenre, setSelectedGenre] = useState<number>(0);
  const [discoverList, setDiscoverList] = useState<any>([]);

  const navigation: any = useNavigation();

  // 1. Fetch Hero & Genres
  useEffect(() => {
    const fetchBase = async () => {
      setLoadingHero(true);
      setLoadingGenres(true);
      try {
        const isMovie = category === 'movie';
        const [hero, genreData] = await Promise.all([
          isMovie ? getNowPlayingMoviesList() : getAiringTodayTVList(),
          isMovie ? getMovieGenresList() : getTVGenresList(),
        ]);
        setHeroList(hero.results);
        setGenres([{ id: 0, name: 'All' }, ...genreData.genres]);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingHero(false);
        setLoadingGenres(false);
      }
    };
    fetchBase();
  }, [category]);

  // 2. Fetch Trending
  useEffect(() => {
    const fetchTrending = async () => {
      setLoadingTrending(true);
      try {
        const data =
          category === 'movie'
            ? await getTrendingMoviesList(trendingTime)
            : await getTrendingTVList(trendingTime);
        setTrendingList(data.results);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingTrending(false);
      }
    };
    fetchTrending();
  }, [category, trendingTime]);

  // 3. Fetch Genre Sections
  useEffect(() => {
    const fetchSections = async () => {
      setLoadingSections(true);
      try {
        const isMovie = category === 'movie';
        const [
          popular,
          topRated,
          upcoming,
          action,
          animation,
          comedy,
          drama,
          horror,
          scifi,
          doc,
          mystery,
        ] = await Promise.all([
          isMovie ? getPopularMoviesList() : getPopularTVList(),
          isMovie ? getTopRatedMoviesList() : getTopRatedTVList(),
          isMovie ? getUpcomingMoviesList() : getOnTheAirTVList(),
          isMovie ? discoverMoviesList(28) : discoverTVList(10759),
          isMovie ? discoverMoviesList(16) : discoverTVList(16),
          isMovie ? discoverMoviesList(35) : discoverTVList(35),
          isMovie ? discoverMoviesList(18) : discoverTVList(18),
          isMovie ? discoverMoviesList(27) : discoverTVList(80),
          isMovie ? discoverMoviesList(878) : discoverTVList(10765),
          isMovie ? discoverMoviesList(99) : discoverTVList(99),
          isMovie ? discoverMoviesList(9648) : discoverTVList(9648),
        ]);

        setPopularList(popular.results);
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
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingSections(false);
      }
    };
    fetchSections();
  }, [category]);

  const fetchDiscovery = useCallback(
    async (genreId: number, type: 'movie' | 'tv') => {
      if (genreId === 0) return;
      setLoadingDiscover(true);
      try {
        const isMovie = type === 'movie';
        const data = isMovie
          ? await discoverMoviesList(genreId)
          : await discoverTVList(genreId);
        setDiscoverList(data.results);
      } catch (error) {
        console.error('Error in fetchDiscovery', error);
      } finally {
        setLoadingDiscover(false);
      }
    },
    [],
  );

  useEffect(() => {
    fetchDiscovery(selectedGenre, category);
  }, [selectedGenre, category, fetchDiscovery]);

  const onRefresh = () => {
    setRefreshing(true);
    // Logic to reset all states if needed or just re-trigger effects
    setRefreshing(false);
  };

  const searchMovies = (search: string) => {
    navigation.navigate('Search', { search });
  };

  // Base loading skeleton only for first load of hero/genres
  if (loadingHero && loadingGenres && heroList.length === 0) {
    return <HomeSkeleton />;
  }

  return (
    <View style={styles.container}>
      <HomeHeader
        selectedCategory={category}
        onSelectCategory={(cat: any) => {
          setCategory(cat);
          setHeroList([]);
          setSelectedGenre(0);
        }}
        searchHandler={searchMovies}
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
        {/* 0. Personalized Greeting */}
        {/* <GreetingHeader
          userName="Shakil"
          userAvatar="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          onProfilePress={() => navigation.navigate('UserAccount')}
        /> */}

        {/* 1. Cinematic Featured Hero */}
        {loadingHero ? (
          <View style={styles.sectionLoader}>
            <ActivityIndicator size="small" color={COLORS.Orange} />
          </View>
        ) : (
          <FeaturedHero
            data={heroList}
            navigation={navigation}
            category={category}
            genres={genres}
          />
        )}

        <LoyaltyCard />

        <QuickActionsBar />

        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onSelectGenre={setSelectedGenre}
        />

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
              variant="poster"
              category={category}
              navigation={navigation}
            />
          ))}

        {/* 3. Trending Section */}
        <View style={styles.trendingHeaderControl}>
          <CategoryHeader
            title={category === 'movie' ? 'Trending' : 'Trending Shows'}
          />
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

        {loadingTrending ? (
          <View style={styles.subSectionLoader}>
            <ActivityIndicator size="small" color={COLORS.Orange} />
          </View>
        ) : (
          <MovieSection
            title=""
            hideHeader={true}
            data={trendingList}
            variant="ranking"
            category={category}
            navigation={navigation}
          />
        )}

        {/* 4. Genre Specific Sections */}
        {loadingSections ? (
          <View style={styles.sectionsContainer}>
            {[1, 2, 3].map(i => (
              <View key={i} style={styles.subSectionLoader}>
                <ActivityIndicator size="small" color={COLORS.Orange} />
              </View>
            ))}
          </View>
        ) : (
          <>
            <MovieSection
              title={
                category === 'movie' ? 'Cinema Originals' : 'Exclusive Series'
              }
              data={trendingList.slice().reverse()}
              variant="banner"
              category={category}
              navigation={navigation}
            />

            <MovieSection
              title={category === 'movie' ? 'Popular' : 'Popular Series'}
              data={popularList}
              variant="banner"
              category={category}
              navigation={navigation}
            />

            <MovieSection
              title={
                category === 'movie' ? 'Action Packed' : 'Action & Adventure'
              }
              data={actionList}
              variant="poster"
              category={category}
              navigation={navigation}
            />

            <AdBanner
              title="Cinema Premium"
              subtitle="Watch in 4K with no ads and unlimited downloads."
              image="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              ctaText="Upgrade Now"
              onPress={() => navigation.navigate('UserAccount')}
            />

            <MovieSection
              title="Animated World"
              data={animationList}
              variant="poster"
              category={category}
              navigation={navigation}
            />

            <MovieSection
              title="Top Rated"
              data={topRatedList}
              variant="wide"
              category={category}
              navigation={navigation}
            />

            <NewsletterSection />

            <MovieSection
              title="Laugh Out Loud"
              data={comedyList}
              variant="poster"
              category={category}
              navigation={navigation}
            />

            <AdBanner
              title="Weekend Special"
              subtitle="Get 50% off on your first seat booking this weekend!"
              image="https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              ctaText="Claim Deal"
              onPress={() => {}}
            />

            <MovieSection
              title="Emotional Dramas"
              data={dramaList}
              variant="poster"
              category={category}
              navigation={navigation}
            />
            <MovieSection
              title={
                category === 'movie' ? 'Horror Movies' : 'Suspense & Crime'
              }
              data={horrorList}
              variant="poster"
              category={category}
              navigation={navigation}
            />
            <MovieSection
              title="Other Worlds"
              data={sciFiList}
              variant="poster"
              category={category}
              navigation={navigation}
            />
            <MovieSection
              title="Real Stories"
              data={docList}
              variant="poster"
              category={category}
              navigation={navigation}
            />
            <MovieSection
              title="Hidden Mysteries"
              data={mysteryList}
              variant="poster"
              category={category}
              navigation={navigation}
            />

            <SpotlightSection />

            <MovieSection
              title={category === 'movie' ? 'Upcoming' : 'On The Air'}
              data={upcomingList}
              variant="poster"
              category={category}
              navigation={navigation}
            />

            <NewsSection />

            <TrailerSection />
          </>
        )}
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
  discoveryLoading: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionLoader: {
    height: width * 1.2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subSectionLoader: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionsContainer: {
    gap: SPACING.space_24,
  },
  contentGap: {
    height: SPACING.space_24,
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
