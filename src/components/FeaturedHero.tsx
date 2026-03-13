/* eslint-disable react-native/no-inline-styles */
import React, { useRef } from 'react';
import {
  Dimensions,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import { baseImagePath } from '../api/apiCall';
import CustomIcon from './CustomIcon';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width;

interface FeaturedHeroProps {
  data: any[];
  navigation: any;
  category: 'movie' | 'tv';
  genres: any[];
}

const FeaturedHero = ({
  data,
  navigation,
  category,
  genres,
}: FeaturedHeroProps) => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const heroData = data.slice(0, 6);

  const getGenreNames = (genreIds: number[]) => {
    return genreIds
      .slice(0, 2)
      .map(id => genres.find(g => g.id === id)?.name || 'Other')
      .join(' • ');
  };

  const getYear = (dateString: string) => {
    return dateString ? dateString.split('-')[0] : 'N/A';
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => {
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

    const inputRange = [
      (index - 1) * ITEM_WIDTH,
      index * ITEM_WIDTH,
      (index + 1) * ITEM_WIDTH,
    ];

    const translateX = scrollX.interpolate({
      inputRange,
      outputRange: [-ITEM_WIDTH * 0.4, 0, ITEM_WIDTH * 0.4],
    });

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.9, 1.1, 0.9],
      extrapolate: 'clamp',
    });

    return (
      <View style={styles.heroItem}>
        <Animated.View
          style={[styles.imageWrapper, { transform: [{ scale }] }]}
        >
          <Animated.Image
            source={{ uri: baseImagePath('w1280', item.backdrop_path) }}
            style={[styles.parallaxImage, { transform: [{ translateX }] }]}
          />
        </Animated.View>

        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.8)', COLORS.Black]}
          style={styles.heroGradient}
        >
          <View style={styles.heroContent}>
            <View style={styles.badgeRow}>
              <View style={styles.glassBadge}>
                <CustomIcon name="radio" style={styles.imdbIcon} />
                <Text style={styles.imdbText}>{item.vote_average?.toFixed(1) || 'N/A'}</Text>
              </View>
              
              <View style={styles.glassBadge}>
                <Text style={styles.badgeText}>{getYear(item.release_date || item.first_air_date)}</Text>
              </View>

              <View style={[styles.glassBadge, styles.qualityBorder]}>
                <Text style={styles.qualityText}>4K ULTRA</Text>
              </View>
            </View>

            <Text style={styles.heroTitle} numberOfLines={2}>
              {item.original_title || item.original_name}
            </Text>

            <Text style={styles.genreText}>
              {getGenreNames(item.genre_ids)}
            </Text>

            <View style={styles.actionRow}>
              <TouchableOpacity 
                activeOpacity={0.9} 
                style={styles.playBtn} 
                onPress={handlePress}
              >
                <CustomIcon
                  name="radio"
                  style={[styles.playIcon, { marginRight: 8 }]}
                />
                <Text style={styles.playBtnText}>Book Tickets</Text>
              </TouchableOpacity>

              <TouchableOpacity activeOpacity={0.7} style={styles.addBtn}>
                <CustomIcon name="plus" style={styles.addIcon} />
              </TouchableOpacity>
            </View>

            {/* Pagination Dots */}
            <View style={styles.paginationContainer}>
              {heroData.map((_, i) => {
                const scaleX = scrollX.interpolate({
                  inputRange: [(i - 1) * width, i * width, (i + 1) * width],
                  outputRange: [1, 2.5, 1],
                  extrapolate: 'clamp',
                });
                const opacity = scrollX.interpolate({
                  inputRange: [(i - 1) * width, i * width, (i + 1) * width],
                  outputRange: [0.3, 1, 0.3],
                  extrapolate: 'clamp',
                });
                return (
                  <Animated.View
                    key={i}
                    style={[
                      styles.dot,
                      {
                        opacity,
                        transform: [{ scaleX }],
                      },
                    ]}
                  />
                );
              })}
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.FlatList
        horizontal
        data={heroData}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true },
        )}
        scrollEventThrottle={16}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: width * 1.35,
    backgroundColor: COLORS.Black,
  },
  heroItem: {
    width: width,
    height: width * 1.35,
    overflow: 'hidden',
  },
  imageWrapper: {
    width: width,
    height: '100%',
  },
  parallaxImage: {
    width: width * 1.6, 
    height: '100%',
    position: 'absolute',
    left: -width * 0.3, 
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '80%',
    justifyContent: 'flex-end',
    paddingBottom: SPACING.space_32,
  },
  heroContent: {
    paddingHorizontal: SPACING.space_24,
    alignItems: 'center',
    gap: 14,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 6,
    alignItems: 'center',
  },
  glassBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    gap: 6,
  },
  qualityBorder: {
    borderColor: COLORS.OrangeRGBA0,
    borderWidth: 1,
    backgroundColor: 'rgba(255, 165, 0, 0.15)',
  },
  imdbIcon: {
    color: '#FFD700',
    fontSize: 12,
  },
  imdbText: {
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: 12,
  },
  badgeText: {
    color: COLORS.WhiteRGBA75,
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: 11,
  },
  qualityText: {
    color: COLORS.Orange,
    fontSize: 9,
    fontFamily: FONTFAMILY.poppins_bold,
    letterSpacing: 1,
  },
  heroTitle: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: 34,
    color: COLORS.White,
    textAlign: 'center',
    lineHeight: 42,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  genreText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_15,
    marginTop: 10,
  },
  playBtn: {
    flexDirection: 'row',
    backgroundColor: COLORS.Orange,
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderRadius: BORDERRADIUS.radius_15,
    alignItems: 'center',
    elevation: 8,
    shadowColor: COLORS.Orange,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  playIcon: {
    fontSize: 20,
    color: COLORS.White,
  },
  playBtnText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  addBtn: {
    height: 52,
    width: 52,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: BORDERRADIUS.radius_15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  addIcon: {
    fontSize: 24,
    color: COLORS.White,
  },
  paginationContainer: {
    flexDirection: 'row',
    height: 10,
    alignItems: 'center',
    gap: 4,
    marginTop: 20,
  },
  dot: {
    width: 8,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.Orange,
    marginHorizontal: 4,
  },
});

export default FeaturedHero;
