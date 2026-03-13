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
  SPACING,
} from '../themes/theme';

const { width } = Dimensions.get('window');

interface RankingCardProps {
  index: number;
  imageUrl: string;
  handlePress: () => void;
}

const RankingCard = ({
  index,
  imageUrl,
  handlePress,
}: RankingCardProps) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.8} 
      onPress={handlePress}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Large Rank Number background */}
        <Text style={styles.rankNumber}>{index + 1}</Text>
        
        <View style={styles.posterContainer}>
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: -SPACING.space_10, // Overlap effect for more depth
    paddingTop: 10,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  posterContainer: {
    width: width / 3.2,
    aspectRatio: 2 / 3,
    borderRadius: BORDERRADIUS.radius_15,
    overflow: 'hidden',
    backgroundColor: COLORS.Grey,
    marginLeft: -25, // Move poster over the number
    elevation: 10,
    shadowColor: COLORS.Black,
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  rankNumber: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: 120, // Slightly larger for more impact
    lineHeight: 125,
    color: COLORS.Black, // Hollow center
    textShadowColor: COLORS.WhiteRGBA75, // White outline/glow
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    zIndex: -1,
    opacity: 0.8,
  },
});

export default RankingCard;
