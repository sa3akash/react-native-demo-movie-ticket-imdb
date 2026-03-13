import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';


interface AdBannerProps {
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  onPress: () => void;
}

const AdBanner = ({
  title,
  subtitle,
  image,
  ctaText,
  onPress,
}: AdBannerProps) => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{uri: image}}
        style={styles.imageBackground}
        imageStyle={{borderRadius: BORDERRADIUS.radius_25}}>
        <LinearGradient
          colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.8)']}
          style={styles.gradient}>
          <View style={styles.adBadge}>
            <Text style={styles.adBadgeText}>SPONSORED</Text>
          </View>
          <View style={styles.content}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
            <TouchableOpacity style={styles.ctaButton} onPress={onPress}>
              <Text style={styles.ctaText}>{ctaText}</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SPACING.space_24,
    marginVertical: SPACING.space_36,
    height: 180,
    elevation: 10,
    shadowColor: COLORS.Orange,
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  imageBackground: {
    flex: 1,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    padding: SPACING.space_24,
    justifyContent: 'flex-end',
  },
  adBadge: {
    position: 'absolute',
    top: SPACING.space_15,
    right: SPACING.space_15,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BORDERRADIUS.radius_4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  adBadgeText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: 8,
    color: COLORS.White,
    letterSpacing: 1,
  },
  content: {
    gap: 4,
  },
  title: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_20,
    color: COLORS.White,
  },
  subtitle: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
    marginBottom: SPACING.space_10,
  },
  ctaButton: {
    backgroundColor: COLORS.Orange,
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.space_15,
    paddingVertical: SPACING.space_8,
    borderRadius: BORDERRADIUS.radius_15,
  },
  ctaText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_12,
    color: COLORS.White,
  },
});

export default AdBanner;
