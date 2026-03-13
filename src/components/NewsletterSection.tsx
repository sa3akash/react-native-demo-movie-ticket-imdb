import React, {useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import CustomIcon from './CustomIcon';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconBox}>
          <CustomIcon name="radio" style={styles.icon} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Stay Updated!</Text>
          <Text style={styles.subtitle}>
            Subscribe to get latest movie news and special offers directly in your inbox.
          </Text>
        </View>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor={COLORS.WhiteRGBA32}
            value={email}
            onChangeText={setEmail}
          />
          <TouchableOpacity style={styles.sendButton} activeOpacity={0.8}>
            <CustomIcon name="arrow-right" style={styles.sendIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.space_24,
    marginVertical: SPACING.space_36,
  },
  card: {
    backgroundColor: COLORS.WhiteRGBA15,
    padding: SPACING.space_32,
    borderRadius: BORDERRADIUS.radius_25,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  iconBox: {
    backgroundColor: 'rgba(255, 85, 36, 0.1)',
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.space_20,
  },
  icon: {
    fontSize: FONTSIZE.size_30,
    color: COLORS.Orange,
  },
  textContainer: {
    marginBottom: SPACING.space_24,
  },
  title: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_20,
    color: COLORS.White,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
    lineHeight: 18,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_10,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.Black,
    borderRadius: BORDERRADIUS.radius_15,
    paddingHorizontal: SPACING.space_20,
    paddingVertical: SPACING.space_15,
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  sendButton: {
    backgroundColor: COLORS.Orange,
    height: 52,
    width: 52,
    borderRadius: BORDERRADIUS.radius_15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendIcon: {
    fontSize: FONTSIZE.size_20,
    color: COLORS.White,
  },
});

export default NewsletterSection;
