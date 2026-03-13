import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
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

const SpotlightSection = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity activeOpacity={0.9} style={styles.cardContainer}>
        <ImageBackground
          source={{
            uri: 'https://image.tmdb.org/t/p/w1280/8YFL3o9uLsAOlLVmUglmS9LSv9n.jpg',
          }}
          style={styles.imageBg}>
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.8)', COLORS.Black]}
            style={styles.gradient}>
            <View style={styles.content}>
              <View style={styles.badge}>
                <CustomIcon name="star" style={styles.badgeIcon} />
                <Text style={styles.badgeText}>EDITOR'S CHOICE</Text>
              </View>
              
              <Text style={styles.title}>Dune: Part Two</Text>
              
              <Text style={styles.description} numberOfLines={3}>
                Paul Atreides unites with Chani and the Fremen while on a warpath
                of revenge against the conspirators who destroyed his family.
              </Text>

              <View style={styles.actionRow}>
                <TouchableOpacity style={styles.bookBtn}>
                  <Text style={styles.bookBtnText}>Book Now</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.detailsBtn}>
                  <CustomIcon name="search" style={styles.detailsIcon} />
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SPACING.space_24,
    marginVertical: SPACING.space_24,
  },
  cardContainer: {
    height: 350,
    borderRadius: BORDERRADIUS.radius_25,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  imageBg: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: SPACING.space_24,
  },
  content: {
    gap: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BORDERRADIUS.radius_10,
    gap: 6,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  badgeIcon: {
    fontSize: 10,
    color: '#FFD700',
  },
  badgeText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: 8,
    color: '#FFD700',
    letterSpacing: 1,
  },
  title: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: 28,
    color: COLORS.White,
  },
  description: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
    lineHeight: 20,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_15,
    marginTop: 8,
  },
  bookBtn: {
    flex: 1,
    backgroundColor: COLORS.Orange,
    paddingVertical: SPACING.space_10,
    borderRadius: BORDERRADIUS.radius_15,
    alignItems: 'center',
  },
  bookBtnText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  detailsBtn: {
    width: 44,
    height: 44,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BORDERRADIUS.radius_15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  detailsIcon: {
    fontSize: 18,
    color: COLORS.White,
  },
});

export default SpotlightSection;
