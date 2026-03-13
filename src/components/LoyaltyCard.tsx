import React from 'react';
import {Text, View, StyleSheet, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import CustomIcon from './CustomIcon';

const LoyaltyCard = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FFD700', '#FFA500', COLORS.Orange]}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.card}>
        <View style={styles.header}>
          <View>
            <Text style={styles.memberShipText}>Cinema Gold Member</Text>
            <Text style={styles.userIdText}>Member ID: #CS-88901</Text>
          </View>
          <CustomIcon name="radio" style={styles.memberIcon} />
        </View>

        <View style={styles.pointsContainer}>
          <Text style={styles.pointsLabel}>Available Points</Text>
          <Text style={styles.pointsValue}>2,450</Text>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>3 tickets to Platinum</Text>
            <Text style={styles.percentageText}>75%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, {width: '75%'}]} />
          </View>
        </View>

        <TouchableOpacity style={styles.rewardBtn}>
          <Text style={styles.rewardBtnText}>View Rewards</Text>
          <CustomIcon name="arrow-right" style={styles.rewardIcon} />
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.space_24,
    marginVertical: SPACING.space_20,
  },
  card: {
    borderRadius: BORDERRADIUS.radius_25,
    padding: SPACING.space_24,
    elevation: 8,
    shadowColor: COLORS.Orange,
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.space_20,
  },
  memberShipText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
  userIdText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: 'rgba(255,255,255,0.7)',
  },
  memberIcon: {
    fontSize: FONTSIZE.size_30,
    color: COLORS.White,
  },
  pointsContainer: {
    marginBottom: SPACING.space_24,
  },
  pointsLabel: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: 'rgba(255,255,255,0.8)',
  },
  pointsValue: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_30,
    color: COLORS.White,
  },
  progressSection: {
    marginBottom: SPACING.space_24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.White,
  },
  percentageText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_12,
    color: COLORS.White,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.White,
    borderRadius: 3,
  },
  rewardBtn: {
    backgroundColor: 'rgba(0,0,0,0.1)',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.space_15,
    paddingVertical: SPACING.space_8,
    borderRadius: BORDERRADIUS.radius_15,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  rewardBtnText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_12,
    color: COLORS.White,
  },
  rewardIcon: {
    fontSize: 10,
    color: COLORS.White,
  },
});

export default LoyaltyCard;
