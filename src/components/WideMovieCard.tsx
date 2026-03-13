import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import LinearGradient from 'react-native-linear-gradient';
import CustomIcon from './CustomIcon';

const { width } = Dimensions.get('window');

interface WideMovieCardProps {
  title: string;
  imageUrl: string;
  handlePress: () => void;
  vote_average: number;
}

const WideMovieCard = ({
  title,
  imageUrl,
  handlePress,
  vote_average,
}: WideMovieCardProps) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.8} 
      onPress={handlePress}
      style={styles.container}
    >
      <View style={styles.cardContainer}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.gradient}
        />
        <View style={styles.infoContainer}>
          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
          <View style={styles.rateContainer}>
            <CustomIcon name="star" style={styles.starIcon} />
            <Text style={styles.voteText}>{vote_average.toFixed(1)}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: SPACING.space_20,
  },
  cardContainer: {
    width: width * 0.75,
    aspectRatio: 16 / 9,
    borderRadius: BORDERRADIUS.radius_15,
    overflow: 'hidden',
    backgroundColor: COLORS.Grey,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  infoContainer: {
    position: 'absolute',
    bottom: SPACING.space_10,
    left: SPACING.space_12,
    right: SPACING.space_12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
    marginRight: SPACING.space_10,
  },
  rateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  starIcon: {
    fontSize: FONTSIZE.size_12,
    color: COLORS.Yellow,
  },
  voteText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_10,
    color: COLORS.White,
  },
});

export default WideMovieCard;
