import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
  TextInput,
} from 'react-native';
import CustomIcon from './CustomIcon';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';

interface HomeHeaderProps {
  selectedCategory: string;
  onSelectCategory: (category: 'movie' | 'tv') => void;
  searchHandler: (query: string) => void;
}

const HomeHeader = ({
  selectedCategory,
  onSelectCategory,
  searchHandler,
}: HomeHeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownHeight = useState(new Animated.Value(0))[0];

  const toggleDropdown = () => {
    const toValue = isOpen ? 0 : 100;
    setIsOpen(!isOpen);
    Animated.spring(dropdownHeight, {
      toValue,
      useNativeDriver: false,
      friction: 8,
      tension: 40,
    }).start();
  };

  const handleSelect = (category: 'movie' | 'tv') => {
    onSelectCategory(category);
    toggleDropdown();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContent}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={toggleDropdown}
          style={styles.trigger}
        >
          <Text style={styles.headerText}>
            {selectedCategory === 'movie' ? 'Movies' : 'TV'}
          </Text>
          <CustomIcon
            name={isOpen ? 'chevron-up' : 'chevron-down'}
            style={styles.arrowIcon}
          />
        </TouchableOpacity>

        <View style={styles.searchBarContainer}>
          <TextInput
            placeholder="Search..."
            placeholderTextColor={COLORS.WhiteRGBA32}
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={() => searchHandler(search)}
          />
          <TouchableOpacity onPress={() => searchHandler(search)}>
            <CustomIcon name="search" style={styles.searchIcon} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.profileContainer}>
          <CustomIcon name="user" style={styles.userIcon} />
        </TouchableOpacity>
      </View>

      <Animated.View
        style={[
          styles.dropdown,
          {
            height: dropdownHeight,
            opacity: dropdownHeight.interpolate({
              inputRange: [0, 100],
              outputRange: [0, 1],
            }),
          },
        ]}
      >
        <TouchableOpacity
          style={styles.dropdownItem}
          onPress={() => handleSelect('movie')}
        >
          <Text
            style={[
              styles.dropdownText,
              selectedCategory === 'movie' ? styles.selectedText : {},
            ]}
          >
            Movies
          </Text>
          {selectedCategory === 'movie' && <View style={styles.dot} />}
        </TouchableOpacity>
        <View style={styles.separator} />
        <TouchableOpacity
          style={styles.dropdownItem}
          onPress={() => handleSelect('tv')}
        >
          <Text
            style={[
              styles.dropdownText,
              selectedCategory === 'tv' ? styles.selectedText : {},
            ]}
          >
            TV Shows
          </Text>
          {selectedCategory === 'tv' && <View style={styles.dot} />}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 10,
    backgroundColor: COLORS.Black,
    paddingTop: SPACING.space_10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_24,
    paddingVertical: SPACING.space_10,
    gap: SPACING.space_12,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.Grey,
    paddingHorizontal: SPACING.space_12,
    paddingVertical: SPACING.space_8,
    borderRadius: SPACING.space_20,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  headerText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  arrowIcon: {
    color: COLORS.Orange,
    fontSize: FONTSIZE.size_12,
    marginLeft: SPACING.space_8,
  },
  searchBarContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.Grey,
    borderRadius: SPACING.space_20,
    paddingHorizontal: SPACING.space_15,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  searchInput: {
    flex: 1,
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    padding: 0,
    height: 36,
  },
  searchIcon: {
    color: COLORS.WhiteRGBA32,
    fontSize: FONTSIZE.size_16,
    marginLeft: SPACING.space_8,
  },
  profileContainer: {
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: COLORS.Orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userIcon: {
    color: COLORS.White,
    fontSize: FONTSIZE.size_18,
  },
  dropdown: {
    marginHorizontal: SPACING.space_24,
    backgroundColor: COLORS.Grey,
    borderRadius: SPACING.space_15,
    overflow: 'hidden',
    position: 'absolute',
    top: 65,
    left: 0,
    width: 150,
    elevation: 10,
    zIndex: 100,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.space_15,
    paddingVertical: SPACING.space_10,
  },
  dropdownText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_14,
    color: COLORS.WhiteRGBA32,
  },
  selectedText: {
    color: COLORS.White,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.Orange,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.WhiteRGBA15,
    marginHorizontal: SPACING.space_15,
  },
});

export default HomeHeader;
