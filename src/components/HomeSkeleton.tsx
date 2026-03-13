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
      {/* One Row Header Skeleton */}
      <View style={styles.header}>
        <SkeletonItem style={styles.categorySelector} />
        <SkeletonItem style={styles.searchBar} />
        <SkeletonItem style={styles.profile} />
      </View>

      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        {/* Featured Hero Skeleton */}
        <View style={styles.heroSkeletonContainer}>
          <SkeletonItem style={styles.heroBanner} />
          <View style={styles.heroTextContainer}>
             <SkeletonItem style={styles.heroTitleSkeleton} />
             <SkeletonItem style={styles.heroGenreSkeleton} />
          </View>
        </View>

        <View style={styles.contentPadding}>
            {/* Genre Filter Skeleton */}
            <View style={styles.genreList}>
            {[1, 2, 3, 4, 5].map((i) => (
                <SkeletonItem key={i} style={styles.genreItem} />
            ))}
            </View>

            {/* Sub Sections Skeleton */}
            {[1, 2, 3, 4, 5].map((i) => (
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
        </View>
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
    alignItems: 'center',
    paddingHorizontal: SPACING.space_24,
    paddingVertical: SPACING.space_20,
    gap: SPACING.space_12,
  },
  categorySelector: {
    width: 80,
    height: 36,
    borderRadius: 18,
  },
  searchBar: {
    flex: 1,
    height: 36,
    borderRadius: 18,
  },
  profile: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  heroSkeletonContainer: {
    width: width,
    height: width * 1.2,
    backgroundColor: COLORS.Grey,
  },
  heroBanner: {
    width: '100%',
    height: '100%',
  },
  heroTextContainer: {
    position: 'absolute',
    bottom: SPACING.space_36,
    width: '100%',
    alignItems: 'center',
    gap: 15,
  },
  heroTitleSkeleton: {
    width: width * 0.7,
    height: 30,
    borderRadius: 8,
  },
  heroGenreSkeleton: {
    width: width * 0.4,
    height: 15,
    borderRadius: 4,
  },
  contentPadding: {
      marginTop: SPACING.space_24,
  },
  genreList: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.space_24,
    marginBottom: SPACING.space_24,
    gap: 20,
  },
  genreItem: {
    width: 80,
    height: 32,
    borderRadius: 15,
  },
  section: {
    marginBottom: SPACING.space_24,
  },
  subCardList: {
    paddingHorizontal: SPACING.space_24,
    gap: 20,
  },
  subCard: {
    width: width / 3,
    aspectRatio: 2 / 3,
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
    marginLeft: SPACING.space_24,
    marginBottom: SPACING.space_15,
    borderRadius: 4,
  },
});

export default HomeSkeleton;
