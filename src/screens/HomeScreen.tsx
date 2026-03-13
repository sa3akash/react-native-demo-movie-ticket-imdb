import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  getNowPlayingMoviesList,
  getPopularMoviesList,
  getTrandingMoviesList,
  getUpcomingMoviesList,
} from '../api/data';
import { COLORS, SPACING } from '../themes/theme';
import InputHeader from '../components/InputHeader';
import { useNavigation } from '@react-navigation/native';
import CategoryHeader from '../components/CategoryHeader';
import SubMovieCard from '../components/SubMovieCard';
import { baseImagePath } from '../api/apiCall';
import MovieCard from '../components/MovieCard';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const [nowPlayingMoviesList, setNowPlayingMoviesList] = React.useState<any>(
    [],
  );

  const [upcomingMoviesList, setUpcomingMoviesList] = React.useState<any>([]);

  const [popularMoviesList, setPopularMoviesList] = React.useState<any>([]);

  const [trandingMoviesList, setTrandingMoviesList] = React.useState<any>([]);

  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();

  useEffect(() => {
    Promise.all([
      getNowPlayingMoviesList(),
      getUpcomingMoviesList(),
      getPopularMoviesList(),
      getTrandingMoviesList(),
    ])
      .then(([nowPlaying, upcoming, popular, tranding]) => {
        setNowPlayingMoviesList(nowPlaying.results);
        setUpcomingMoviesList(upcoming.results);
        setPopularMoviesList(popular.results);
        setTrandingMoviesList(tranding.results);
        setLoading(false); // Only set to false after the results arrive
      })
      .catch(error => {
        setLoading(false);
        Alert.alert('Error', 'Something went wrong');
        console.error(' Something went wrong in HomeScreen Function', error);
      });
  }, []);

  const searchMovies = (search: string) => {
    navigation.navigate('Search', { search });
  };

  if (loading) {
    return (
      <ScrollView
        style={styles.container}
        bounces={false}
        contentContainerStyle={styles.scrollViewContainer}
      >
        <StatusBar hidden />
        <View style={styles.inputHeaderContainer}>
          <InputHeader searchHandler={searchMovies} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.Orange} />
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      bounces={false}
      contentContainerStyle={styles.scrollViewContainer}
    >
      <StatusBar hidden />
      <View style={styles.inputHeaderContainer}>
        <InputHeader searchHandler={searchMovies} />
      </View>
      <CategoryHeader title="Now Playing" />
      <FlatList
        horizontal
        data={nowPlayingMoviesList}
        contentContainerStyle={styles.nowPlayingContainer}
        snapToInterval={width * 0.7 + SPACING.space_36}
        decelerationRate="fast"
        bounces={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <MovieCard
            title={item.original_title}
            imageUrl={baseImagePath('w780', item.poster_path)}
            shouldMarginatedEnd={false}
            cardWidth={width * 0.7}
            isFirstCard={index === 0}
            isLastCard={index === nowPlayingMoviesList.length - 1}
            handlePress={() => {
              navigation.navigate('MovieDetails', {
                movieId: item.id,
                movieTitle: item.original_title,
              });
            }}
            genre={item.genre_ids.slice(1, 4)}
            vote_average={item.vote_average}
            vote_count={item.vote_count}
          />
        )}
      />
      <CategoryHeader title="Popular" />
      <FlatList
        horizontal
        data={popularMoviesList}
        contentContainerStyle={styles.subMovieCardContainer}
        keyExtractor={item => item.id}
        bounces={false}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <SubMovieCard
            title={item.original_title}
            imageUrl={baseImagePath('w342', item.poster_path)}
            shouldMarginatedEnd={true}
            cardWidth={width / 3}
            isFirstCard={index === 0}
            isLastCard={index === upcomingMoviesList.length - 1}
            handlePress={() => {
              navigation.navigate('MovieDetails', {
                movieId: item.id,
                movieTitle: item.original_title,
              });
            }}
          />
        )}
      />
      <CategoryHeader title="Tranding" />
      <FlatList
        horizontal
        data={trandingMoviesList}
        contentContainerStyle={styles.subMovieCardContainer}
        keyExtractor={item => item.id}
        bounces={false}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <SubMovieCard
            title={item.original_title}
            imageUrl={baseImagePath('w342', item.poster_path)}
            shouldMarginatedEnd={true}
            cardWidth={width / 3}
            isFirstCard={index === 0}
            isLastCard={index === upcomingMoviesList.length - 1}
            handlePress={() => {
              navigation.navigate('MovieDetails', {
                movieId: item.id,
                movieTitle: item.original_title,
              });
            }}
          />
        )}
      />
      <CategoryHeader title="Upcoming" />
      <FlatList
        horizontal
        data={upcomingMoviesList}
        contentContainerStyle={styles.subMovieCardContainer}
        keyExtractor={item => item.id}
        bounces={false}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <SubMovieCard
            title={item.original_title}
            imageUrl={baseImagePath('w342', item.poster_path)}
            shouldMarginatedEnd={true}
            cardWidth={width / 3}
            isFirstCard={index === 0}
            isLastCard={index === upcomingMoviesList.length - 1}
            handlePress={() => {
              navigation.navigate('MovieDetails', {
                movieId: item.id,
                movieTitle: item.original_title,
              });
            }}
          />
        )}
      />
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },

  scrollViewContainer: {
    // flex: 1,
  },

  inputHeaderContainer: {
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_28,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  subMovieCardContainer: {
    gap: SPACING.space_36,
  },
  nowPlayingContainer: {
    gap: SPACING.space_36,
    paddingHorizontal: (width - width * 0.7) / 2,
  },
});
