import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import CustomIcon from './CustomIcon';
import CategoryHeader from './CategoryHeader';

const {width} = Dimensions.get('window');

const TRAILER_DATA = [
  {
    id: 1,
    title: 'Spider-Man: Beyond',
    release: 'Dec 15, 2026',
    image: 'https://images.unsplash.com/photo-1635805737707-57580445.png?fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Interstellar II',
    release: 'Nov 02, 2026',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'The Batman: Part II',
    release: 'Oct 10, 2026',
    image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?fit=crop&w=800&q=80',
  },
];

const TrailerSection = () => {
  return (
    <View style={styles.container}>
      <CategoryHeader title="Exclusive Trailers" />
      <FlatList
        data={TRAILER_DATA}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.card} activeOpacity={0.9}>
            <Image source={{uri: item.image}} style={styles.trailerImage} />
            <View style={styles.overlay}>
              <View style={styles.playIconContainer}>
                <CustomIcon name="video" style={styles.playIcon} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                <View style={styles.metaRow}>
                    <CustomIcon name="star" style={styles.calendarIcon} />
                    <Text style={styles.dateText}>{item.release}</Text>
                </View>
              </View>
              <View style={styles.comingSoonBadge}>
                <Text style={styles.badgeText}>UPCOMING</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.space_36,
  },
  listContent: {
    paddingHorizontal: SPACING.space_24,
    gap: SPACING.space_20,
  },
  card: {
    width: width * 0.7,
    height: 160,
    borderRadius: BORDERRADIUS.radius_25,
    overflow: 'hidden',
    backgroundColor: COLORS.DarkGrey,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  trailerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: SPACING.space_20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIconContainer: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: COLORS.Orange,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: COLORS.Orange,
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  playIcon: {
    fontSize: 24,
    color: COLORS.White,
    marginLeft: 4, // Center play icon compensation
  },
  textContainer: {
    position: 'absolute',
    bottom: SPACING.space_15,
    left: SPACING.space_15,
    right: SPACING.space_15,
  },
  title: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  calendarIcon: {
    fontSize: 10,
    color: COLORS.Orange,
  },
  dateText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA75,
  },
  comingSoonBadge: {
    position: 'absolute',
    top: SPACING.space_15,
    right: SPACING.space_15,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BORDERRADIUS.radius_10,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA32,
  },
  badgeText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: 8,
    color: COLORS.Orange,
    letterSpacing: 0.5,
  },
});

export default TrailerSection;
