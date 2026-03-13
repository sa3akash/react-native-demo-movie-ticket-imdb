import React from 'react';
import {Text, View, StyleSheet, TouchableOpacity} from 'react-native';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import CustomIcon from './CustomIcon';

const ActionItem = ({icon, title, color}: any) => {
  return (
    <TouchableOpacity style={styles.actionItem} activeOpacity={0.7}>
      <View style={[styles.iconBox, {backgroundColor: `${color}15`}]}>
        <CustomIcon name={icon} style={[styles.icon, {color: color}]} />
      </View>
      <Text style={styles.actionTitle}>{title}</Text>
    </TouchableOpacity>
  );
};

const QuickActionsBar = () => {
  return (
    <View style={styles.container}>
      <ActionItem icon="video" title="Watchlist" color={COLORS.Orange} />
      <ActionItem icon="search" title="History" color="#47CACC" />
      <ActionItem icon="star" title="Reviews" color="#FFD700" />
      <ActionItem icon="settings" title="Downloads" color="#A29BFE" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.space_24,
    marginVertical: SPACING.space_24,
  },
  actionItem: {
    alignItems: 'center',
    gap: 8,
  },
  iconBox: {
    height: 50,
    width: 50,
    borderRadius: BORDERRADIUS.radius_15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  icon: {
    fontSize: FONTSIZE.size_20,
  },
  actionTitle: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA75,
  },
});

export default QuickActionsBar;
