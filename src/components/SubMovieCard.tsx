import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { BORDERRADIUS, COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';

interface SubMovieCardProps {
  title: string;
  imageUrl: string;
  cardWidth: number;
  isFirstCard: boolean;
  isLastCard: boolean;
  shouldMarginatedEnd?: boolean;
  shouldMarginatedAround?: boolean;
  handlePress: () => void;
}

const SubMovieCard = ({
  title,
  imageUrl,
  shouldMarginatedEnd,
  isFirstCard,
  cardWidth,
  isLastCard,
  shouldMarginatedAround,
  handlePress,
}: SubMovieCardProps) => {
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
    flex: 1,
    backgroundColor: COLORS.Black,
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
});
