import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import CustomIcon from './CustomIcon';

const {width} = Dimensions.get('window');

interface BannerCardProps {
  title: string;
  imageUrl: string;
  vote_average: number;
  handlePress: () => void;
  label?: string;
}

const BannerCard = ({
  title,
  imageUrl,
  vote_average,
  handlePress,
  label,
}: BannerCardProps) => {
  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
      <View style={styles.container}>
        <Image source={{uri: imageUrl}} style={styles.cardImage} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)', COLORS.Black]}
          style={styles.gradient}>
          {label && (
            <View style={styles.labelContainer}>
              <Text style={styles.labelText}>{label}</Text>
            </View>
          )}
          <View style={styles.infoContainer}>
            <Text numberOfLines={1} style={styles.title}>
              {title}
            </Text>
            <View style={styles.metaRow}>
              <View style={styles.rateContainer}>
                <CustomIcon name="star" style={styles.starIcon} />
                <Text style={styles.rateText}>{vote_average.toFixed(1)}</Text>
              </View>
              <View style={styles.dot} />
              <Text style={styles.typeText}>Exclusive</Text>
            </View>
          </View>
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.85,
    height: 200,
    borderRadius: BORDERRADIUS.radius_25,
    overflow: 'hidden',
    backgroundColor: COLORS.Grey,
    marginRight: SPACING.space_20,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '70%',
    padding: SPACING.space_20,
    justifyContent: 'flex-end',
  },
  labelContainer: {
    position: 'absolute',
    top: SPACING.space_15,
    left: SPACING.space_15,
    backgroundColor: COLORS.Orange,
    paddingHorizontal: SPACING.space_10,
    paddingVertical: 2,
    borderRadius: BORDERRADIUS.radius_10,
  },
  labelText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_10,
    color: COLORS.White,
    textTransform: 'uppercase',
  },
  infoContainer: {
    gap: 2,
  },
  title: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_18,
    color: COLORS.White,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_10,
  },
  rateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  starIcon: {
    fontSize: FONTSIZE.size_12,
    color: COLORS.Yellow,
  },
  rateText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.White,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: COLORS.WhiteRGBA32,
  },
  typeText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
  },
});

export default BannerCard;
