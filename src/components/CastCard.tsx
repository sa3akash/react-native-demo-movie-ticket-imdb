import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {BORDERRADIUS, COLORS, FONTFAMILY, FONTSIZE, SPACING} from '../themes/theme';

interface CastCardProps {
  cardWidth: number;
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
        {maxWidth: props.cardWidth},
      ]}>
      <Image
        source={{uri: props.imagePath}}
        style={[styles.cardImage, {width: props.cardWidth}]}
      />
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {props.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {props.subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  cardImage: {
    aspectRatio: 1920 / 2880,
    borderRadius: BORDERRADIUS.radius_25 * 4,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: SPACING.space_8,
    width: '100%',
  },
  title: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_10,
    color: COLORS.White,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_8,
    color: COLORS.WhiteRGBA32,
    textAlign: 'center',
  },
});

export default CastCard;
