import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {BORDERRADIUS, COLORS, FONTFAMILY, FONTSIZE, SPACING} from '../themes/theme';

interface CastCardProps {
  shouldMarginatedAround: boolean;
  cardWidth: number;
  isFirstCard: boolean;
  isLastCard: boolean;
  imagePath: string;
  title: string;
  subtitle: string;
  handlePress: () => void;
}

const CastCard = (props: CastCardProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={props.handlePress}
      style={[
        styles.container,
        props.shouldMarginatedAround ? {margin: SPACING.space_12} : {},
        props.isFirstCard ? {marginLeft: SPACING.space_24} : {},
        props.isLastCard ? {marginRight: SPACING.space_24} : {},
        {maxWidth: props.cardWidth},
      ]}>
      <Image
        source={{uri: props.imagePath}}
        style={[styles.cardImage, {width: props.cardWidth}]}
      />
      <Text style={styles.title} numberOfLines={1}>
        {props.title}
      </Text>
      <Text style={styles.subtitle} numberOfLines={1}>
        {props.subtitle}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  cardImage: {
    aspectRatio: 1920 / 2880,
    borderRadius: BORDERRADIUS.radius_25 * 4,
  },
  title: {
    alignSelf: 'stretch',
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.White,
  },
  subtitle: {
    alignSelf: 'stretch',
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_10,
    color: COLORS.White,
  },
});

export default CastCard;
