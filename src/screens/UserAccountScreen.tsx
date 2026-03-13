import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import AppHeader from '../components/AppHeader';
import CustomIcon from '../components/CustomIcon';

const SettingItem = ({icon, title, subtitle, handlePress}: any) => {
  return (
    <TouchableOpacity style={styles.settingContainer} onPress={handlePress}>
      <View style={styles.iconBox}>
        <CustomIcon name={icon} style={styles.iconStyle} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.titleStyle}>{title}</Text>
        {subtitle && <Text style={styles.subtitleStyle}>{subtitle}</Text>}
      </View>
      <View style={styles.arrowBox}>
        <CustomIcon name="arrow-right" style={styles.arrowIcon} />
      </View>
    </TouchableOpacity>
  );
};

const UserAccountScreen = ({navigation}: any) => {
  const userData = {
    name: 'Shakil Ahmed',
    email: 'shakil.ahmed@example.com',
    avatar: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <View style={styles.appHeaderContainer}>
        <AppHeader
          name="close"
          header={'Profile'}
          action={() => navigation.goBack()}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        <View style={styles.profileContainer}>
          <Image source={{uri: userData.avatar}} style={styles.avatarImage} />
          <Text style={styles.profileName}>{userData.name}</Text>
          <Text style={styles.profileEmail}>{userData.email}</Text>
        </View>

        <View style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>Account</Text>
          <SettingItem
            icon="user"
            title="Edit Profile"
            handlePress={() => navigation.navigate('EditProfile')}
          />
          <SettingItem
            icon="settings"
            title="Password & Security"
            handlePress={() => navigation.navigate('Security')}
          />
        </View>

        <View style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>App Settings</Text>
          <SettingItem
            icon="radio"
            title="Notifications"
            handlePress={() => navigation.navigate('Notifications')}
          />
          <SettingItem
            icon="search"
            title="App Settings"
            subtitle="Theme, Language, Quality"
            handlePress={() => navigation.navigate('AppSettings')}
          />
        </View>

        <View style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>About</Text>
          <SettingItem
            icon="info"
            title="Privacy Policy"
            handlePress={() =>
              navigation.navigate('SettingsDetail', {title: 'Privacy Policy'})
            }
          />
          <SettingItem
            icon="info"
            title="Terms of Service"
            handlePress={() =>
              navigation.navigate('SettingsDetail', {title: 'Terms of Service'})
            }
          />
          <SettingItem
            icon="info"
            title="Help & Support"
            handlePress={() =>
              navigation.navigate('SettingsDetail', {title: 'Help & Support'})
            }
          />
        </View>

        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>Log Out</Text>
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
    paddingBottom: SPACING.space_36 * 2,
    paddingHorizontal: SPACING.space_24,
  },
  profileContainer: {
    alignItems: 'center',
    paddingVertical: SPACING.space_36,
  },
  avatarImage: {
    height: 120,
    width: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: COLORS.Orange,
    marginBottom: SPACING.space_24,
  },
  profileName: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_20,
    color: COLORS.White,
  },
  profileEmail: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA32,
  },
  categoryContainer: {
    marginTop: SPACING.space_36,
  },
  categoryTitle: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
    marginBottom: SPACING.space_20,
  },
  settingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WhiteRGBA15,
    paddingVertical: SPACING.space_15,
    paddingHorizontal: SPACING.space_20,
    borderRadius: BORDERRADIUS.radius_20,
    marginBottom: SPACING.space_15,
  },
  iconBox: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 85, 36, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.space_15,
  },
  iconStyle: {
    fontSize: FONTSIZE.size_20,
    color: COLORS.Orange,
  },
  textContainer: {
    flex: 1,
  },
  titleStyle: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  subtitleStyle: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA32,
  },
  arrowBox: {
    paddingLeft: SPACING.space_10,
  },
  arrowIcon: {
    fontSize: FONTSIZE.size_14,
    color: COLORS.WhiteRGBA32,
  },
  logoutButton: {
    marginTop: SPACING.space_36 * 2,
    backgroundColor: COLORS.Orange,
    paddingVertical: SPACING.space_15,
    borderRadius: BORDERRADIUS.radius_25,
    alignItems: 'center',
  },
  logoutText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
});

export default UserAccountScreen;