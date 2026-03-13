import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import CustomIcon from './CustomIcon';

interface InputHeaderProps {
  searchHandler: (search: string) => void;
}

const InputHeader = ({ searchHandler }: InputHeaderProps) => {
  const [search, setSearch] = useState('');

  const handleClear = () => {
    setSearch('');
    searchHandler('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={search}
        onChangeText={(text) => {
          setSearch(text);
          searchHandler(text);
        }}
        placeholder="Search for movies..."
        placeholderTextColor={COLORS.WhiteRGBA15}
      />
      <View style={styles.iconContainer}>
        {search.length > 0 && (
          <TouchableOpacity onPress={handleClear} style={styles.clearIcon}>
            <CustomIcon
              name="close"
              size={FONTSIZE.size_18}
              color={COLORS.WhiteRGBA32}
            />
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={() => searchHandler(search)}>
          <CustomIcon
            name="search"
            size={FONTSIZE.size_20}
            color={COLORS.Orange}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default InputHeader;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
    paddingVertical: SPACING.space_4,
    paddingHorizontal: SPACING.space_20,
    borderRadius: BORDERRADIUS.radius_25 * 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.WhiteRGBA15,
  },
  input: {
    flex: 1,
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    height: 45,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_10,
  },
  clearIcon: {
    padding: SPACING.space_4,
  },
});
