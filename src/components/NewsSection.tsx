import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import CategoryHeader from './CategoryHeader';

const NEWS_DATA = [
  {
    id: 1,
    title: 'James Cameron confirms Avatar 4 and 5 details',
    source: 'The Hollywood Reporter',
    time: '2h ago',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?fit=crop&w=400&q=80',
  },
  {
    id: 2,
    title: 'New Batman spin-off series in early development',
    source: 'Variety',
    time: '5h ago',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?fit=crop&w=400&q=80',
  },
  {
    id: 3,
    title: 'Oscar 2026: Early predictions for Best Picture',
    source: 'Deadline',
    time: '12h ago',
    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?fit=crop&w=400&q=80',
  },
];

const NewsSection = () => {
  return (
    <View style={styles.container}>
      <CategoryHeader title="Cinema News" />
      <FlatList
        data={NEWS_DATA}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.card} activeOpacity={0.9}>
            <Image source={{uri: item.image}} style={styles.newsImage} />
            <View style={styles.infoContainer}>
              <View style={styles.sourceRow}>
                <Text style={styles.sourceText}>{item.source}</Text>
                <View style={styles.dot} />
                <Text style={styles.timeText}>{item.time}</Text>
              </View>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.space_24,
  },
  listContent: {
    paddingHorizontal: SPACING.space_24,
    gap: SPACING.space_15,
  },
  card: {
    width: 200,
    backgroundColor: COLORS.DarkGrey,
    borderRadius: BORDERRADIUS.radius_20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  newsImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: SPACING.space_12,
    gap: 6,
  },
  sourceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sourceText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: 8,
    color: COLORS.Orange,
    textTransform: 'uppercase',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: COLORS.WhiteRGBA32,
  },
  timeText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: 8,
    color: COLORS.WhiteRGBA32,
  },
  title: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.White,
    lineHeight: 18,
  },
});

export default NewsSection;
