import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';

interface CategorySelectorProps {
  categories: { id: string; name: string }[];
  selectedCategory: string;
  onSelect: (id: string) => void;
}

const CategorySelector = ({
  categories,
  selectedCategory,
  onSelect,
}: CategorySelectorProps) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatListContainer}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const isSelected = selectedCategory === item.id;
          return (
            <TouchableOpacity
              onPress={() => onSelect(item.id)}
              style={[
                styles.categoryBtn,
                isSelected ? styles.selectedBtn : {},
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  isSelected ? styles.selectedText : {},
                ]}
              >
                {item.name}
              </Text>
              {isSelected && <View style={styles.activeDot} />}
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: SPACING.space_24,
  },
  flatListContainer: {
    paddingHorizontal: SPACING.space_36,
    gap: SPACING.space_20,
  },
  categoryBtn: {
    alignItems: 'center',
    paddingBottom: SPACING.space_8,
  },
  selectedBtn: {
    // Optional extra styling for selected button
  },
  categoryText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_16,
    color: COLORS.WhiteRGBA32,
  },
  selectedText: {
    color: COLORS.White,
  },
  activeDot: {
    width: SPACING.space_4,
    height: SPACING.space_4,
    borderRadius: SPACING.space_4,
    backgroundColor: COLORS.Orange,
    marginTop: SPACING.space_4,
  },
});

export default CategorySelector;
