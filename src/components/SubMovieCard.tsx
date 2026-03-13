import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { BORDERRADIUS, COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';

interface SubMovieCardProps {
  title: string;
  imageUrl: string;
  cardWidth: number;
  handlePress: () => void;
}

const SubMovieCard = ({
  title,
  imageUrl,
  cardWidth,
  handlePress,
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
});
