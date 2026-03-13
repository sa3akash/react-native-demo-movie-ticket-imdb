import React, {useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
} from 'react-native';
import {
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
  BORDERRADIUS,
} from '../themes/theme';
import AppHeader from '../components/AppHeader';

const SecurityScreen = ({navigation}: any) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <View style={styles.appHeaderContainer}>
        <AppHeader
          name="close"
          header={'Security'}
          action={() => navigation.goBack()}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Change Password</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Old Password"
              placeholderTextColor={COLORS.WhiteRGBA32}
              secureTextEntry
              value={oldPassword}
              onChangeText={setOldPassword}
            />
          </View>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="New Password"
              placeholderTextColor={COLORS.WhiteRGBA32}
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
            />
          </View>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Confirm New Password"
              placeholderTextColor={COLORS.WhiteRGBA32}
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>
          <TouchableOpacity style={styles.updateButton}>
            <Text style={styles.updateText}>Update Password</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Authentication</Text>
          <View style={styles.toggleItem}>
            <View style={styles.textContainer}>
              <Text style={styles.itemTitle}>Face ID / Touch ID</Text>
              <Text style={styles.itemSubtitle}>Enable biometric login for extra security</Text>
            </View>
            <Switch
              trackColor={{false: COLORS.Grey, true: COLORS.Orange}}
              thumbColor={COLORS.White}
              onValueChange={setBiometricEnabled}
              value={biometricEnabled}
            />
          </View>
          <View style={styles.toggleItem}>
            <View style={styles.textContainer}>
              <Text style={styles.itemTitle}>Two-Factor Authentication</Text>
              <Text style={styles.itemSubtitle}>Secure your account with a secondary code</Text>
            </View>
            <Switch
              trackColor={{false: COLORS.Grey, true: COLORS.Orange}}
              thumbColor={COLORS.White}
              onValueChange={setTwoFactorEnabled}
              value={twoFactorEnabled}
            />
          </View>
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
  inputContainer: {
    marginBottom: SPACING.space_15,
  },
  input: {
    backgroundColor: COLORS.WhiteRGBA15,
    borderRadius: BORDERRADIUS.radius_15,
    paddingHorizontal: SPACING.space_20,
    paddingVertical: SPACING.space_15,
    color: COLORS.White,
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  updateButton: {
    backgroundColor: 'rgba(255, 85, 36, 0.15)',
    paddingVertical: SPACING.space_15,
    borderRadius: BORDERRADIUS.radius_25,
    alignItems: 'center',
    marginTop: SPACING.space_10,
    borderWidth: 1,
    borderColor: COLORS.Orange,
  },
  updateText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_14,
    color: COLORS.Orange,
  },
  toggleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.WhiteRGBA15,
    padding: SPACING.space_20,
    borderRadius: BORDERRADIUS.radius_20,
    marginBottom: SPACING.space_15,
  },
  textContainer: {
    flex: 1,
    paddingRight: SPACING.space_10,
  },
  itemTitle: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  itemSubtitle: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA32,
    marginTop: 2,
  },
});

export default SecurityScreen;
