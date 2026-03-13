import React, {useRef} from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';
import { BORDERRADIUS, COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';

interface GenreFilterProps {
  genres: any[];
  selectedGenre: number;
  onSelectGenre: (genreId: number) => void;
}

const GENRE_ICONS: {[key: string]: string} = {
    'Action': '🔥',
    'Adventure': '🧭',
    'Animation': '🎨',
    'Comedy': '😂',
    'Crime': '🚔',
    'Documentary': '📹',
    'Drama': '🎭',
    'Family': '👨‍👩‍👧‍👦',
    'Fantasy': '🧙‍♂️',
    'History': '📜',
    'Horror': '👻',
    'Music': '🎵',
    'Mystery': '🔍',
    'Romance': '💝',
    'Science Fiction': '🚀',
    'TV Movie': '📺',
    'Thriller': '🔪',
    'War': '⚔️',
    'Western': '🤠',
};

const GenreItem = ({ item, isActive, onSelectGenre }: { item: any; isActive: boolean; onSelectGenre: (id: number) => void }) => {
  const animatedScale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(animatedScale, {
      toValue: 0.92,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(animatedScale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: animatedScale }] }}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={() => onSelectGenre(item.id)}
        style={[styles.genreItem, isActive ? styles.activeGenre : {}]}
      >
        <Text style={styles.iconText}>{GENRE_ICONS[item.name] || '🎬'}</Text>
        <Text style={[styles.genreText, isActive ? styles.activeText : {}]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const GenreFilter = ({ genres, selectedGenre, onSelectGenre }: GenreFilterProps) => {
  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        data={genres}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        renderItem={({ item }) => (
          <GenreItem 
            item={item} 
            isActive={selectedGenre === item.id} 
            onSelectGenre={onSelectGenre} 
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.space_20,
  },
  contentContainer: {
    paddingHorizontal: SPACING.space_24,
    gap: SPACING.space_12,
  },
  genreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_16,
    paddingVertical: SPACING.space_10,
    borderRadius: BORDERRADIUS.radius_20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    gap: 8,
  },
  activeGenre: {
    backgroundColor: COLORS.Orange,
    borderColor: COLORS.Orange,
    elevation: 10,
    shadowColor: COLORS.Orange,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  iconText: {
    fontSize: 14,
  },
  genreText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
  },
  activeText: {
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_bold,
  },
});

export default GenreFilter;
