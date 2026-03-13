import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import CustomIcon from './CustomIcon';

interface SubMovieCardProps {
  title: string;
  imageUrl: string;
  cardWidth: number;
  isFirstCard: boolean;
  isLastCard: boolean;
  shouldMarginatedEnd?: boolean;
  shouldMarginatedAround?: boolean;
  handlePress: () => void;
  genre: number[];
  vote_average: number;
  vote_count: number;
}

const MovieCard = ({
  title,
  imageUrl,
  shouldMarginatedEnd,
  isFirstCard,
  cardWidth,
  isLastCard,
  shouldMarginatedAround,
  handlePress,
  genre,
  vote_average,
  vote_count,
}: SubMovieCardProps) => {
  const genres = {
    28: 'Action',
    12: 'Adventure',
    16: 'Animation',
    35: 'Comedy',
    80: 'Crime',
    99: 'Documentry',
    18: 'Drama',
    10751: 'Family',
    14: 'Fantasy',
    36: 'History',
    27: 'Horror',
    10402: 'Music',
    9648: 'Mystry',
    10749: 'Romance',
    878: 'Science Fiction',
    10770: 'TV Movie',
    53: 'Thriller',
    10752: 'War',
    37: 'Western',
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <View
        style={[
          styles.container,
          shouldMarginatedEnd
            ? isFirstCard
              ? { marginLeft: SPACING.space_36 }
              : isLastCard
              ? { marginRight: SPACING.space_36 }
              : {}
            : {},
          shouldMarginatedAround ? { margin: SPACING.space_12 } : {},
          { maxWidth: cardWidth },
        ]}
      >
        <Image
          source={{ uri: imageUrl }}
          style={[styles.image, { width: cardWidth }]}
        />
        <View>
          <View style={styles.rateContainer}>
            <CustomIcon name="star" style={styles.starIcon} />
            <Text style={styles.voteText}>
              {vote_average} ({vote_count})
            </Text>
          </View>

          <Text numberOfLines={1} style={styles.text}>
            {title}
          </Text>

          <View style={styles.genreContainer}>
            {genre.map(item => {
              return (
                <View key={item} style={styles.genreBox}>
                  <Text style={styles.genreText}>
                    {genres[item as keyof typeof genres]}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default MovieCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },

  image: {
    aspectRatio: 2 / 3,
    borderRadius: BORDERRADIUS.radius_20,
  },

  text: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_24,
    color: COLORS.White,
    textAlign: 'center',
    paddingVertical: SPACING.space_10,
  },
  rateContainer: {
    flexDirection: 'row',
    gap: SPACING.space_10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.space_10,
  },
  starIcon: {
    fontSize: FONTSIZE.size_20,
    color: COLORS.Yellow,
  },
  voteText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  genreContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: SPACING.space_20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  genreBox: {
    borderColor: COLORS.WhiteRGBA50,
    borderWidth: 1,
    paddingVertical: SPACING.space_4,
    paddingHorizontal: SPACING.space_10,
    borderRadius: BORDERRADIUS.radius_25,
  },
  genreText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA75,
  },
});
