import React from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  View,
} from 'react-native';
import { SPACING } from '../themes/theme';
import CategoryHeader from './CategoryHeader';
import SubMovieCard from './SubMovieCard';
import WideMovieCard from './WideMovieCard';
import RankingCard from './RankingCard';
import BannerCard from './BannerCard';
import { baseImagePath } from '../api/apiCall';

const { width } = Dimensions.get('window');

type SectionVariant = 'poster' | 'wide' | 'ranking' | 'banner';

interface MovieSectionProps {
  title: string;
  data: any[];
  variant?: SectionVariant;
  category: 'movie' | 'tv';
  navigation: any;
  hideHeader?: boolean;
}

const MovieSection = ({
  title,
  data,
  variant = 'poster',
  category,
  navigation,
  hideHeader = false,
}: MovieSectionProps) => {

  const handlePress = (item: any) => {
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
  };

  const renderCard = ({ item, index }: { item: any; index: number }) => {
    switch (variant) {
      case 'ranking':
        return (
          <RankingCard
            index={index}
            imageUrl={baseImagePath('w342', item.poster_path)}
            handlePress={() => handlePress(item)}
          />
        );
      case 'wide':
        return (
          <WideMovieCard
            title={item.original_title || item.original_name}
            imageUrl={baseImagePath('w780', item.backdrop_path)}
            handlePress={() => handlePress(item)}
            vote_average={item.vote_average}
          />
        );
      case 'banner':
        return (
          <BannerCard
            title={item.original_title || item.original_name}
            imageUrl={baseImagePath('w780', item.backdrop_path)}
            vote_average={item.vote_average}
            handlePress={() => handlePress(item)}
            label={index === 0 ? 'Featured' : undefined}
          />
        );
      case 'poster':
      default:
        return (
          <SubMovieCard
            title={item.original_title || item.original_name}
            imageUrl={baseImagePath('w342', item.poster_path)}
            cardWidth={width / 3}
            handlePress={() => handlePress(item)}
            vote_average={item.vote_average}
          />
        );
    }
  };

  return (
    <View style={styles.container}>
      {!hideHeader && <CategoryHeader title={title} />}
      <FlatList
        horizontal
        data={data}
        contentContainerStyle={[
            styles.listContent,
            variant === 'ranking' 
                ? { paddingLeft: SPACING.space_24 + 10, paddingRight: SPACING.space_36 } 
                : { paddingHorizontal: SPACING.space_24, paddingRight: SPACING.space_36 }
        ]}
        keyExtractor={item => item.id.toString()}
        bounces={false}
        showsHorizontalScrollIndicator={false}
        renderItem={renderCard}
        snapToInterval={
            variant === 'wide' ? (width * 0.75) + SPACING.space_20 : 
            variant === 'banner' ? (width * 0.85) + SPACING.space_20 : 
            variant === 'poster' ? (width / 3) + SPACING.space_20 :
            undefined
        }
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.space_36,
  },
  listContent: {
    paddingVertical: SPACING.space_4,
  },
});

export default MovieSection;
