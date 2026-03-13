import React, {useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  ScrollView,
  Switch,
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

const NotificationItem = ({title, subtitle, value, onValueChange}: any) => {
  return (
    <View style={styles.itemContainer}>
      <View style={styles.textContainer}>
        <Text style={styles.itemTitle}>{title}</Text>
        <Text style={styles.itemSubtitle}>{subtitle}</Text>
      </View>
      <Switch
        trackColor={{false: COLORS.Grey, true: COLORS.Orange}}
        thumbColor={COLORS.White}
        ios_backgroundColor={COLORS.Grey}
        onValueChange={onValueChange}
        value={value}
      />
    </View>
  );
};

const NotificationsScreen = ({navigation}: any) => {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [promoEnabled, setPromoEnabled] = useState(true);
  const [releaseEnabled, setReleaseEnabled] = useState(true);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <View style={styles.appHeaderContainer}>
        <AppHeader
          name="close"
          header={'Notifications'}
          action={() => navigation.goBack()}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <NotificationItem
            title="Push Notifications"
            subtitle="Get instant alerts for new movies"
            value={pushEnabled}
            onValueChange={setPushEnabled}
          />
          <NotificationItem
            title="Email Notifications"
            subtitle="Weekly newsletters and receipts"
            value={emailEnabled}
            onValueChange={setEmailEnabled}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Content Updates</Text>
          <NotificationItem
            title="New Releases"
            subtitle="Alerts for movies you follow"
            value={releaseEnabled}
            onValueChange={setReleaseEnabled}
          />
          <NotificationItem
            title="Promotions & Deals"
            subtitle="Discounts and special offers"
            value={promoEnabled}
            onValueChange={setPromoEnabled}
          />
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.saveText}>Save Preferences</Text>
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
  itemContainer: {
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

export default NotificationsScreen;
