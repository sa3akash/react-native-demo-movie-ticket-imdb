import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
  Platform,
} from 'react-native';
import CustomIcon from './CustomIcon';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';

interface HomeHeaderProps {
  selectedCategory: string;
  onSelectCategory: (category: 'movie' | 'tv') => void;
}

const HomeHeader = ({
  selectedCategory,
  onSelectCategory,
}: HomeHeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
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
            {selectedCategory === 'movie' ? 'Movies' : 'TV Shows'}
          </Text>
          <CustomIcon
            name={isOpen ? 'chevron-up' : 'chevron-down'}
            style={styles.arrowIcon}
          />
        </TouchableOpacity>
        <View style={styles.profileContainer}>
          <View style={styles.profilePlaceholder}>
            <CustomIcon name="user" style={styles.userIcon} />
          </View>
        </View>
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
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.space_36,
    paddingVertical: SPACING.space_10,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_20,
    color: COLORS.White,
  },
  arrowIcon: {
    color: COLORS.Orange,
    fontSize: FONTSIZE.size_16,
    marginLeft: SPACING.space_8,
    marginTop: 4,
  },
  profileContainer: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: COLORS.Orange,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.Orange,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  profilePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  userIcon: {
    color: COLORS.White,
    fontSize: FONTSIZE.size_20,
  },
  dropdown: {
    marginHorizontal: SPACING.space_36,
    backgroundColor: COLORS.Grey,
    borderRadius: SPACING.space_15,
    overflow: 'hidden',
    position: 'absolute',
    top: 55,
    left: 0,
    right: 0,
    elevation: 10,
    zIndex: 100,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.space_20,
    paddingVertical: SPACING.space_12,
  },
  dropdownText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_16,
    color: COLORS.WhiteRGBA32,
  },
  selectedText: {
    color: COLORS.White,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.Orange,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.WhiteRGBA15,
    marginHorizontal: SPACING.space_20,
  },
});

export default HomeHeader;
