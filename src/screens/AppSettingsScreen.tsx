import React, {useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
  BORDERRADIUS,
} from '../themes/theme';
import AppHeader from '../components/AppHeader';

const SelectionItem = ({title, selected, onPress}: any) => {
  return (
    <TouchableOpacity
      style={[
        styles.selectionItem,
        selected ? styles.selectionItemActive : {},
      ]}
      onPress={onPress}>
      <Text style={[styles.selectionText, selected ? {color: COLORS.Orange} : {}]}>
        {title}
      </Text>
      <View
        style={[
          styles.radioCircle,
          selected ? {backgroundColor: COLORS.Orange, borderColor: COLORS.Orange} : {},
        ]}
      />
    </TouchableOpacity>
  );
};

const AppSettingsScreen = ({navigation}: any) => {
  const [theme, setTheme] = useState('Dark');
  const [language, setLanguage] = useState('English');
  const [quality, setQuality] = useState('High (1080p)');

  const themes = ['Light', 'Dark', 'System Default'];
  const languages = ['English', 'Spanish', 'French', 'German', 'Hindi', 'Bengali'];
  const qualities = ['Data Saver', 'Standard (720p)', 'High (1080p)', 'Ultra (4K)'];

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <View style={styles.appHeaderContainer}>
        <AppHeader
          name="close"
          header={'App Settings'}
          action={() => navigation.goBack()}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Theme</Text>
          {themes.map((t) => (
            <SelectionItem
              key={t}
              title={t}
              selected={theme === t}
              onPress={() => setTheme(t)}
            />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Video Quality</Text>
          {qualities.map((q) => (
            <SelectionItem
              key={q}
              title={q}
              selected={quality === q}
              onPress={() => setQuality(q)}
            />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Language</Text>
          <View style={styles.languageGrid}>
            {languages.map((l) => (
              <TouchableOpacity
                key={l}
                style={[
                  styles.languageChip,
                  language === l ? {backgroundColor: COLORS.Orange} : {},
                ]}
                onPress={() => setLanguage(l)}>
                <Text
                  style={[
                    styles.languageText,
                    language === l ? {color: COLORS.White} : {},
                  ]}>
                  {l}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.saveText}>Apply Changes</Text>
        </TouchableOpacity>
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
    paddingBottom: SPACING.space_36,
  },
  section: {
    marginTop: SPACING.space_24,
  },
  sectionTitle: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
    marginBottom: SPACING.space_20,
  },
  selectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.WhiteRGBA15,
    padding: SPACING.space_20,
    borderRadius: BORDERRADIUS.radius_20,
    marginBottom: SPACING.space_10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectionItemActive: {
    borderColor: COLORS.Orange,
    backgroundColor: 'rgba(255, 85, 36, 0.05)',
  },
  selectionText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.WhiteRGBA32,
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.space_10,
  },
  languageChip: {
    paddingHorizontal: SPACING.space_20,
    paddingVertical: SPACING.space_10,
    borderRadius: BORDERRADIUS.radius_25,
    backgroundColor: COLORS.WhiteRGBA15,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  languageText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
  },
  saveButton: {
    marginTop: SPACING.space_36 * 1.5,
    backgroundColor: COLORS.Orange,
    paddingVertical: SPACING.space_15,
    borderRadius: BORDERRADIUS.radius_25,
    alignItems: 'center',
  },
  saveText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
});

export default AppSettingsScreen;
