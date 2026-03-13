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

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={search}
        onChangeText={setSearch}
        placeholder="Search your movies..."
        placeholderTextColor={COLORS.WhiteRGBA15}
      />
      <TouchableOpacity onPress={() => searchHandler(search)}>
        <CustomIcon
          name="search"
          size={FONTSIZE.size_20}
          color={COLORS.Orange}
        />
      </TouchableOpacity>
    </View>
  );
};

export default InputHeader;

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderColor: COLORS.WhiteRGBA15,
    paddingVertical: SPACING.space_8,
    paddingHorizontal: SPACING.space_24,
    borderRadius: BORDERRADIUS.radius_25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    color: COLORS.White,
    width: '90%',
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
  },
  profile: {
    color: COLORS.White,
  },
});
