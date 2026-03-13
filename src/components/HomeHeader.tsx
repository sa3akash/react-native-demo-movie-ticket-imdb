import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';
import CustomIcon from './CustomIcon';
import { BORDERRADIUS, COLORS, FONTFAMILY, SPACING } from '../themes/theme';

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
  const dropdownHeight = useState(new Animated.Value(0))[0];

  const toggleDropdown = () => {
    const toValue = isOpen ? 0 : 1;
    setIsOpen(!isOpen);
    Animated.timing(dropdownHeight, {
      toValue,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };

  const handleSelect = (category: 'movie' | 'tv') => {
    onSelectCategory(category);
    toggleDropdown();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={toggleDropdown}
          style={styles.categoryTrigger}>
          <Text style={styles.categoryTitle}>
            {selectedCategory === 'movie' ? 'Movies' : 'TV Shows'}
          </Text>
          <CustomIcon name={isOpen ? 'chevron-up' : 'chevron-down'} style={styles.chevron} />
        </TouchableOpacity>

        <View style={styles.rightIcons}>
           <TouchableOpacity onPress={() => searchHandler('')} style={styles.iconBtn}>
              <CustomIcon name="search" style={styles.icon} />
           </TouchableOpacity>
           <TouchableOpacity style={styles.iconBtn}>
              <CustomIcon name="user" style={styles.icon} />
           </TouchableOpacity>
        </View>
      </View>

      <Animated.View style={[styles.dropdown, { 
        height: dropdownHeight.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 100]
        }),
        opacity: dropdownHeight 
      }]}>
         <TouchableOpacity style={styles.dropItem} onPress={() => handleSelect('movie')}>
            <Text style={[styles.dropText, selectedCategory === 'movie' && styles.activeText]}>Movies</Text>
         </TouchableOpacity>
         <TouchableOpacity style={styles.dropItem} onPress={() => handleSelect('tv')}>
            <Text style={[styles.dropText, selectedCategory === 'tv' && styles.activeText]}>TV Shows</Text>
         </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.Black,
    paddingHorizontal: SPACING.space_24,
    paddingTop: SPACING.space_20 * 2,
    paddingBottom: SPACING.space_10,
    zIndex: 100,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryTitle: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: 24,
    color: COLORS.White,
  },
  chevron: {
    color: COLORS.Orange,
    fontSize: 14,
    marginTop: 4,
  },
  rightIcons: {
    flexDirection: 'row',
    gap: 15,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    color: COLORS.White,
    fontSize: 18,
  },
  dropdown: {
    backgroundColor: COLORS.Grey,
    borderRadius: BORDERRADIUS.radius_15,
    marginTop: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  dropItem: {
    padding: SPACING.space_15,
  },
  dropText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: 14,
    color: COLORS.WhiteRGBA32,
  },
  activeText: {
    color: COLORS.Orange,
  },
});

export default HomeHeader;
