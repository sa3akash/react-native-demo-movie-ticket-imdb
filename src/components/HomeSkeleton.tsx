import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { COLORS, SPACING } from '../themes/theme';

const { width } = Dimensions.get('window');

const SkeletonItem = ({ style }: { style: any }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.6,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [opacity]);

  return <Animated.View style={[style, { opacity, backgroundColor: COLORS.WhiteRGBA15 }]} />;
};

const HomeSkeleton = () => {
  return (
    <View style={styles.container}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        {/* Header Skeleton */}
        <View style={styles.header}>
          <SkeletonItem style={styles.title} />
          <SkeletonItem style={styles.profile} />
        </View>

        {/* Search Bar Skeleton */}
        <View style={styles.searchContainer}>
          <SkeletonItem style={styles.searchBar} />
        </View>

        {/* Genre Filter Skeleton */}
        <View style={styles.genreList}>
          {[1, 2, 3, 4, 5].map((i) => (
            <SkeletonItem key={i} style={styles.genreItem} />
          ))}
        </View>

        {/* Hero Section Skeleton */}
        <View style={styles.section}>
          <SkeletonItem style={styles.sectionTitle} />
          <View style={styles.heroWrapper}>
            <SkeletonItem style={styles.heroCard} />
            <SkeletonItem style={styles.heroTextLarge} />
            <View style={styles.heroGenreRow}>
               <SkeletonItem style={styles.heroGenreBox} />
               <SkeletonItem style={styles.heroGenreBox} />
            </View>
          </View>
        </View>

        {/* Sub Sections Skeleton (Expanded for Big App) */}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <View key={i} style={styles.section}>
            <SkeletonItem style={styles.sectionTitleSmall} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.subCardList}>
              {[1, 2, 3, 4].map((j) => (
                <View key={j}>
                    <SkeletonItem style={styles.subCard} />
                    <SkeletonItem style={styles.subCardText} />
                </View>
              ))}
            </ScrollView>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_36,
    paddingVertical: SPACING.space_10,
    marginTop: SPACING.space_10,
  },
  title: {
    width: 100,
    height: 28,
    borderRadius: 8,
  },
  profile: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  searchContainer: {
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_28,
  },
  searchBar: {
    height: 50,
    borderRadius: 25,
  },
  genreList: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.space_36,
    marginVertical: SPACING.space_10,
    gap: 12,
  },
  genreItem: {
    width: 70,
    height: 32,
    borderRadius: 15,
  },
  section: {
    marginBottom: SPACING.space_24,
  },
  sectionTitle: {
    width: 140,
    height: 22,
    marginLeft: SPACING.space_36,
    marginBottom: SPACING.space_15,
    borderRadius: 4,
  },
  heroWrapper: {
    alignItems: 'center',
  },
  heroCard: {
    width: width * 0.7,
    aspectRatio: 2/3,
    borderRadius: 20,
  },
  heroTextLarge: {
    width: width * 0.5,
    height: 24,
    marginTop: 20,
    borderRadius: 4,
  },
  heroGenreRow: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 15,
  },
  heroGenreBox: {
    width: 60,
    height: 20,
    borderRadius: 20,
  },
  subCardList: {
    paddingHorizontal: SPACING.space_36,
    gap: SPACING.space_36,
  },
  subCard: {
    width: width / 3,
    aspectRatio: 2/3,
    borderRadius: 20,
  },
  subCardText: {
    width: width / 3,
    height: 12,
    marginTop: 10,
    borderRadius: 4,
    alignSelf: 'center',
  },
  sectionTitleSmall: {
    width: 100,
    height: 22,
    marginLeft: SPACING.space_36,
    marginBottom: SPACING.space_15,
    borderRadius: 4,
  },
});

export default HomeSkeleton;
