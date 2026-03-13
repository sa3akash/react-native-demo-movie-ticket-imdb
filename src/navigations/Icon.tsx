import { StyleSheet, View } from 'react-native';
import { COLORS, FONTSIZE, SPACING } from '../themes/theme';
import CustomIcon from '../components/CustomIcon';

type IconProps = {
  focused: boolean;
  color: string;
  size: number;
};

export const HomeIcon = ({ focused }: IconProps) => {
  return (
    <View
      style={[
        styles.activeTabBarBg,
        { backgroundColor: focused ? COLORS.Orange : COLORS.Black },
      ]}
    >
      <CustomIcon name="video" color={COLORS.White} size={FONTSIZE.size_30} />
    </View>
  );
};

export const SearchIcon = ({ focused }: IconProps) => {
  return (
    <View
      style={[
        styles.activeTabBarBg,
        { backgroundColor: focused ? COLORS.Orange : COLORS.Black },
      ]}
    >
      <CustomIcon name="search" color={COLORS.White} size={FONTSIZE.size_30} />
    </View>
  );
};

export const TicketIcon = ({ focused }: IconProps) => {
  return (
    <View
      style={[
        styles.activeTabBarBg,
        { backgroundColor: focused ? COLORS.Orange : COLORS.Black },
      ]}
    >
      <CustomIcon name="ticket" color={COLORS.White} size={FONTSIZE.size_30} />
    </View>
  );
};

export const UserIcon = ({ focused }: IconProps) => {
  return (
    <View
      style={[
        styles.activeTabBarBg,
        { backgroundColor: focused ? COLORS.Orange : COLORS.Black },
      ]}
    >
      <CustomIcon name="user" color={COLORS.White} size={FONTSIZE.size_30} />
    </View>
  );
};

const styles = StyleSheet.create({
  activeTabBarBg: {
    backgroundColor: COLORS.Black,
    width: SPACING.space_10 * 5,
    height: SPACING.space_10 * 5,
    borderRadius: SPACING.space_10 * 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
