import React, {useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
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

const EditProfileScreen = ({navigation}: any) => {
  const [name, setName] = useState('Shakil Ahmed');
  const [email, setEmail] = useState('shakil.ahmed@example.com');
  const [phone, setPhone] = useState('+880 123 456 789');
  const [bio, setBio] = useState('Movie enthusiast and UI/UX designer.');
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigation.goBack();
    }, 2000);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar hidden />
      <View style={styles.appHeaderContainer}>
        <AppHeader
          name="close"
          header={'Edit Profile'}
          action={() => navigation.goBack()}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <View style={styles.profileContainer}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{
                uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
              }}
              style={styles.avatarImage}
            />
            <TouchableOpacity style={styles.editIconBox}>
              <CustomIcon name="settings" style={styles.editIcon} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Name"
            placeholderTextColor={COLORS.WhiteRGBA32}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={COLORS.WhiteRGBA32}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Phone"
            placeholderTextColor={COLORS.WhiteRGBA32}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Bio</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Tell us about yourself"
            placeholderTextColor={COLORS.WhiteRGBA32}
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          disabled={loading}>
          <Text style={styles.saveText}>
            {loading ? 'Saving...' : 'Save Changes'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
    paddingBottom: SPACING.space_36,
    paddingHorizontal: SPACING.space_24,
  },
  profileContainer: {
    alignItems: 'center',
    paddingVertical: SPACING.space_24,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarImage: {
    height: 120,
    width: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: COLORS.Orange,
  },
  editIconBox: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: COLORS.Orange,
    height: 32,
    width: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.Black,
  },
  editIcon: {
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
  inputContainer: {
    marginTop: SPACING.space_24,
  },
  label: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_14,
    color: COLORS.WhiteRGBA75,
    marginBottom: SPACING.space_10,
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
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  saveButton: {
    marginTop: SPACING.space_36 * 1.5,
    backgroundColor: COLORS.Orange,
    paddingVertical: SPACING.space_15,
    borderRadius: BORDERRADIUS.radius_25,
    alignItems: 'center',
    shadowColor: COLORS.Orange,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  saveText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
});

export default EditProfileScreen;
