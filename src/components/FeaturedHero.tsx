import React from 'react';
import {
  Dimensions,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';
import { baseImagePath } from '../api/apiCall';

const { width } = Dimensions.get('window');

interface FeaturedHeroProps {
  data: any[];
  navigation: any;
  category: 'movie' | 'tv';
  genres: any[];
}

const FeaturedHero = ({ data, navigation, category, genres }: FeaturedHeroProps) => {
  const getGenreName = (id: number) => {
    const genre = genres.find((g: any) => g.id === id);
    return genre ? genre.name : 'Other';
  };

  const renderItem = ({ item }: { item: any }) => {
    const handlePress = () => {
      if (category === 'movie') {
        navigation.navigate('MovieDetails', {
          movieId: item.id,
          movieTitle: item.original_title,
        });
      } else {
        navigation.navigate('TVDetails', {
          tvId: item.id,
          tvTitle: item.original_name,
        });
      }
    };

    return (
      <TouchableOpacity activeOpacity={0.9} onPress={handlePress}>
        <ImageBackground
          source={{ uri: baseImagePath('w780', item.backdrop_path) }}
          style={styles.heroImage}
        >
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.5)', COLORS.Black]}
            style={styles.heroGradient}
          >
            <View style={styles.heroInfo}>
              <Text style={styles.heroTitle} numberOfLines={2}>
                {item.original_title || item.original_name}
              </Text>
              <View style={styles.genreRow}>
                {item.genre_ids.slice(0, 3).map((g: any, i: number) => (
                    <View key={i} style={styles.genreDotContainer}>
                         <Text style={styles.heroGenreText}>{getGenreName(g)}</Text>
                         {i < 2 && <View style={styles.dot} />}
                    </View>
                ))}
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        data={data.slice(0, 5)}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
      />
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    height: width * 1.2,
    backgroundColor: COLORS.Black,
  },
  heroImage: {
    width: width,
    height: width * 1.2,
    justifyContent: 'flex-end',
  },
  heroGradient: {
    paddingBottom: SPACING.space_36,
    paddingHorizontal: SPACING.space_36,
    height: '60%',
    justifyContent: 'flex-end',
  },
  heroInfo: {
    alignItems: 'center',
  },
  heroTitle: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_30,
    color: COLORS.White,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
    marginBottom: SPACING.space_10,
  },
  genreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  genreDotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  heroGenreText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.Orange,
  },
});

export default FeaturedHero;
