import React from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  View,
} from 'react-native';
import { SPACING } from '../themes/theme';
import CategoryHeader from './CategoryHeader';
import MovieCard from './MovieCard';
import SubMovieCard from './SubMovieCard';
import { baseImagePath } from '../api/apiCall';

const { width } = Dimensions.get('window');

interface MovieSectionProps {
  title: string;
  data: any[];
  type: 'hero' | 'sub';
  category: 'movie' | 'tv';
  navigation: any;
  hideHeader?: boolean;
}

const MovieSection = ({
  title,
  data,
  type,
  category,
  navigation,
  hideHeader = false,
}: MovieSectionProps) => {
  if (type === 'hero') {
    return (
      <View style={styles.container}>
        {!hideHeader && <CategoryHeader title={title} />}
        <FlatList
          horizontal
          data={data}
          contentContainerStyle={styles.nowPlayingContainer}
          snapToInterval={width * 0.7 + SPACING.space_36}
          decelerationRate="fast"
          bounces={false}
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item, index }) => (
            <MovieCard
              title={item.original_title || item.original_name}
              imageUrl={baseImagePath('w780', item.poster_path)}
              shouldMarginatedEnd={false}
              cardWidth={width * 0.7}
              isFirstCard={index === 0}
              isLastCard={index === data.length - 1}
              handlePress={() => {
                if (category === 'movie') {
                  navigation.navigate('MovieDetails', {
                    movieId: item.id,
                    movieTitle: item.original_title,
                    type: 'movie',
                  });
                } else {
                  navigation.navigate('TVDetails', {
                    tvId: item.id,
                    tvTitle: item.original_name,
                  });
                }
              }}
              genre={item.genre_ids.slice(1, 4)}
              vote_average={item.vote_average}
              vote_count={item.vote_count}
            />
          )}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {!hideHeader && <CategoryHeader title={title} />}
      <FlatList
        horizontal
        data={data}
        contentContainerStyle={styles.subMovieCardContainer}
        keyExtractor={item => item.id.toString()}
        bounces={false}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <SubMovieCard
            title={item.original_title || item.original_name}
            imageUrl={baseImagePath('w342', item.poster_path)}
            shouldMarginatedEnd={true}
            cardWidth={width / 3}
            isFirstCard={index === 0}
            isLastCard={index === data?.length - 1}
              handlePress={() => {
                if (category === 'movie') {
                  navigation.navigate('MovieDetails', {
                    movieId: item.id,
                    movieTitle: item.original_title,
                    type: 'movie',
                  });
                } else {
                  navigation.navigate('TVDetails', {
                    tvId: item.id,
                    tvTitle: item.original_name,
                  });
                }
              }}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.space_24,
  },
  subMovieCardContainer: {
    gap: SPACING.space_36,
  },
  nowPlayingContainer: {
    gap: SPACING.space_36,
    paddingHorizontal: (width - width * 0.7) / 2,
  },
});

export default MovieSection;
