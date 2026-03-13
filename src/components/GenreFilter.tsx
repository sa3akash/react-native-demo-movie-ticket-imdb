import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';

interface GenreFilterProps {
  genres: any[];
  selectedGenre: number;
  onSelectGenre: (genreId: number) => void;
}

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
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onSelectGenre(item.id)}
            style={[
              styles.genreItem,
              selectedGenre === item.id ? styles.activeGenre : {},
            ]}
          >
            <Text
              style={[
                styles.genreText,
                selectedGenre === item.id ? styles.activeText : {},
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.space_10,
  },
  contentContainer: {
    paddingHorizontal: SPACING.space_36,
    gap: SPACING.space_10,
  },
  genreItem: {
    paddingHorizontal: SPACING.space_16,
    paddingVertical: SPACING.space_8,
    borderRadius: SPACING.space_15,
    backgroundColor: COLORS.Grey,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeGenre: {
    backgroundColor: COLORS.Orange + '20', // Subtle orange background
    borderColor: COLORS.Orange,
  },
  genreText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA32,
  },
  activeText: {
    color: COLORS.Orange,
  },
});

export default GenreFilter;
