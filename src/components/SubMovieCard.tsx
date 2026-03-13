import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { BORDERRADIUS, COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';
import CustomIcon from './CustomIcon';

interface SubMovieCardProps {
  title: string;
  imageUrl: string;
  cardWidth: number;
  handlePress: () => void;
  vote_average?: number;
}

const SubMovieCard = ({
  title,
  imageUrl,
  cardWidth,
  handlePress,
  vote_average,
}: SubMovieCardProps) => {
  return (
    <TouchableOpacity onPress={handlePress}>
      <View
        style={[
          styles.container,
          { width: cardWidth },
        ]}
      >
        <Image
          source={{ uri: imageUrl }}
          style={[styles.image, { width: cardWidth }]}
        />
        {vote_average !== undefined && (
          <View style={styles.rateBadge}>
            <CustomIcon name="star" style={styles.starIcon} />
            <Text style={styles.rateText}>{vote_average.toFixed(1)}</Text>
          </View>
        )}
        <Text numberOfLines={1} style={styles.text}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default SubMovieCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.Black,
    marginRight: SPACING.space_20,
  },

  image: {
    aspectRatio: 2 / 3,
    borderRadius: BORDERRADIUS.radius_20,
  },

  text: {
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    textAlign: 'center',
    paddingVertical: SPACING.space_10,
  },
  rateBadge: {
    position: 'absolute',
    top: 10,
    right: 30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BORDERRADIUS.radius_10,
  },
  starIcon: {
    fontSize: FONTSIZE.size_10,
    color: COLORS.Yellow,
  },
  rateText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_10,
    color: COLORS.White,
  },
});
