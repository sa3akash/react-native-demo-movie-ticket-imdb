import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import {
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import AppHeader from '../components/AppHeader';

const SettingsDetailScreen = ({navigation, route}: any) => {
  const {title} = route.params;

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <View style={styles.appHeaderContainer}>
        <AppHeader
          name="close"
          header={title}
          action={() => navigation.goBack()}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <View style={styles.contentBox}>
          <Text style={styles.messageText}>
            This is the {title} screen. In a real application, this would contain
            functional settings, toggles, or information related to your account.
          </Text>
          <Text style={styles.subMessageText}>
            Our premium dark mode interface ensures that even utility screens look
            stunning and consistent with the rest of the Cinema app.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  appHeaderContainer: {
    marginHorizontal: SPACING.space_24,
    marginTop: SPACING.space_20 * 2,
    marginBottom: SPACING.space_20,
  },
  scrollContainer: {
    paddingHorizontal: SPACING.space_24,
    paddingTop: SPACING.space_36,
  },
  contentBox: {
    backgroundColor: COLORS.WhiteRGBA15,
    padding: SPACING.space_24,
    borderRadius: SPACING.space_20,
  },
  messageText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
    textAlign: 'center',
    marginBottom: SPACING.space_20,
  },
  subMessageText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    color: COLORS.WhiteRGBA32,
    textAlign: 'center',
  },
});

export default SettingsDetailScreen;
