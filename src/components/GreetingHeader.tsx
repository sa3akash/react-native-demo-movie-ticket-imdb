import React from 'react';
import {Text, View, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {COLORS, FONTFAMILY, FONTSIZE, SPACING} from '../themes/theme';
import CustomIcon from './CustomIcon';

interface GreetingHeaderProps {
  userName: string;
  userAvatar: string;
  onProfilePress: () => void;
}

const GreetingHeader = ({
  userName,
  userAvatar,
  onProfilePress,
}: GreetingHeaderProps) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <View style={styles.locationRow}>
          <CustomIcon name="radio" style={styles.locationIcon} />
          <Text style={styles.locationText}>Mumbai, IN</Text>
          <CustomIcon name="radio" style={styles.chevronIcon} />
        </View>
        <Text style={styles.greetingText}>{getGreeting()},</Text>
        <Text style={styles.nameText}>{userName} 👋</Text>
      </View>
      <TouchableOpacity onPress={onProfilePress} activeOpacity={0.8}>
        <Image source={{uri: userAvatar}} style={styles.profileImage} />
        <View style={styles.activeDot} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.space_24,
    marginTop: SPACING.space_20,
    marginBottom: SPACING.space_10,
  },
  textContainer: {
    gap: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  locationIcon: {
    fontSize: 10,
    color: COLORS.Orange,
  },
  locationText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA75,
  },
  chevronIcon: {
    fontSize: 8,
    color: COLORS.WhiteRGBA32,
    transform: [{rotate: '90deg'}],
  },
  greetingText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    color: COLORS.WhiteRGBA32,
  },
  nameText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_20,
    color: COLORS.White,
  },
  profileImage: {
    height: 44,
    width: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORS.Orange,
  },
  activeDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: COLORS.Black,
  },
});

export default GreetingHeader;
