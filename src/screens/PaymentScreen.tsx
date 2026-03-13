import React, {useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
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

const PAYMENT_METHODS = [
  {id: 'apple', name: 'Apple Pay', icon: 'cast', color: '#000000'},
  {id: 'card', name: 'Credit Card', icon: 'radio', color: COLORS.Orange},
  {id: 'paypal', name: 'PayPal', icon: 'search', color: '#003087'},
  {id: 'google', name: 'Google Pay', icon: 'star', color: '#4285F4'},
];

const PaymentScreen = ({navigation, route}: any) => {
  const {ticketData, seatPrice, snackPrice, selectedSnacks} = route.params;
  const [selectedMethod, setSelectedMethod] = useState('card');
  const totalPrice = seatPrice + snackPrice;

  const handlePay = () => {
    navigation.navigate('Ticket', {
      ...route.params,
      ticketData: {
          ...ticketData,
          price: `$${totalPrice.toFixed(2)}`,
          orderId: ticketData.orderId || '#ORD-' + Math.floor(Math.random() * 1000000),
      }
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.appHeaderContainer}>
        <AppHeader
          name="close"
          header={'Payment'}
          action={() => navigation.goBack()}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        
        <View style={styles.methodsContainer}>
            {PAYMENT_METHODS.map((method) => (
                <TouchableOpacity 
                    key={method.id} 
                    style={[
                        styles.methodCard,
                        selectedMethod === method.id ? styles.selectedMethod : {}
                    ]}
                    onPress={() => setSelectedMethod(method.id)}>
                    <View style={[styles.iconBox, {backgroundColor: `${method.color}15`}]}>
                        <CustomIcon name={method.icon} style={[styles.methodIcon, {color: method.color}]} />
                    </View>
                    <Text style={styles.methodName}>{method.name}</Text>
                    <View style={styles.radioOuter}>
                        {selectedMethod === method.id && <View style={styles.radioInner} />}
                    </View>
                </TouchableOpacity>
            ))}
        </View>

        <Text style={[styles.sectionTitle, {marginTop: SPACING.space_36}]}>Order Summary</Text>
        <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Cinema Tickets</Text>
                <Text style={styles.summaryValue}>${seatPrice.toFixed(2)}</Text>
            </View>
            {snackPrice > 0 && (
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Snacks & Drinks</Text>
                    <Text style={styles.summaryValue}>${snackPrice.toFixed(2)}</Text>
                </View>
            )}
            {selectedSnacks.length > 0 && (
                <View style={styles.snackList}>
                    <Text style={styles.snackListText}>
                        Incl. {selectedSnacks.map((s: any) => `${s.quantity}x ${s.title}`).join(', ')}
                    </Text>
                </View>
            )}
            <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Tech Fee</Text>
                <Text style={styles.summaryValue}>$1.50</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total to Pay</Text>
                <Text style={styles.totalValue}>${(totalPrice + 1.5).toFixed(2)}</Text>
            </View>
        </View>

        <TouchableOpacity style={styles.promoButton}>
            <CustomIcon name="search" style={styles.promoIcon} />
            <Text style={styles.promoText}>Have a promo code?</Text>
            <CustomIcon name="plus" style={styles.plusIcon} />
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
          <Text style={styles.payBtnText}>Pay ${(totalPrice + 1.5).toFixed(2)} Now</Text>
        </TouchableOpacity>
      </View>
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
    marginBottom: SPACING.space_24,
  },
  scrollContainer: {
    paddingHorizontal: SPACING.space_24,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_18,
    color: COLORS.White,
    marginBottom: SPACING.space_20,
  },
  methodsContainer: {
      gap: SPACING.space_15,
  },
  methodCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.DarkGrey,
      borderRadius: BORDERRADIUS.radius_20,
      padding: SPACING.space_15,
      borderWidth: 1,
      borderColor: COLORS.WhiteRGBA15,
  },
  selectedMethod: {
      borderColor: COLORS.Orange,
      backgroundColor: 'rgba(255, 85, 36, 0.05)',
  },
  iconBox: {
      height: 44,
      width: 44,
      borderRadius: BORDERRADIUS.radius_10,
      justifyContent: 'center',
      alignItems: 'center',
  },
  methodIcon: {
      fontSize: FONTSIZE.size_20,
  },
  methodName: {
      flex: 1,
      marginLeft: SPACING.space_15,
      fontFamily: FONTFAMILY.poppins_medium,
      fontSize: FONTSIZE.size_14,
      color: COLORS.White,
  },
  radioOuter: {
      height: 20,
      width: 20,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: COLORS.WhiteRGBA32,
      justifyContent: 'center',
      alignItems: 'center',
  },
  radioInner: {
      height: 10,
      width: 10,
      borderRadius: 5,
      backgroundColor: COLORS.Orange,
  },
  summaryCard: {
      backgroundColor: COLORS.DarkGrey,
      borderRadius: BORDERRADIUS.radius_25,
      padding: SPACING.space_24,
      borderWidth: 1,
      borderColor: COLORS.WhiteRGBA15,
  },
  summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 10,
  },
  summaryLabel: {
      fontFamily: FONTFAMILY.poppins_regular,
      fontSize: FONTSIZE.size_14,
      color: COLORS.WhiteRGBA75,
  },
  summaryValue: {
      fontFamily: FONTFAMILY.poppins_medium,
      fontSize: FONTSIZE.size_14,
      color: COLORS.White,
  },
  divider: {
      height: 1,
      backgroundColor: COLORS.WhiteRGBA15,
      marginVertical: 15,
  },
  totalLabel: {
      fontFamily: FONTFAMILY.poppins_semibold,
      fontSize: FONTSIZE.size_18,
      color: COLORS.White,
  },
  totalValue: {
      fontFamily: FONTFAMILY.poppins_bold,
      fontSize: FONTSIZE.size_20,
      color: COLORS.Orange,
  },
  promoButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: SPACING.space_24,
      backgroundColor: 'rgba(255,255,255,0.05)',
      padding: SPACING.space_15,
      borderRadius: BORDERRADIUS.radius_15,
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: COLORS.WhiteRGBA32,
  },
  promoIcon: {
      fontSize: 16,
      color: COLORS.WhiteRGBA32,
  },
  promoText: {
      flex: 1,
      marginLeft: SPACING.space_12,
      fontFamily: FONTFAMILY.poppins_medium,
      fontSize: FONTSIZE.size_12,
      color: COLORS.WhiteRGBA75,
  },
  snackList: {
      marginBottom: 10,
      paddingLeft: 10,
      borderLeftWidth: 2,
      borderLeftColor: COLORS.Orange,
  },
  snackListText: {
      fontFamily: FONTFAMILY.poppins_regular,
      fontSize: FONTSIZE.size_10,
      color: COLORS.WhiteRGBA32,
  },
  plusIcon: {
      fontSize: 12,
      color: COLORS.WhiteRGBA32,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.Black,
    padding: SPACING.space_24,
    borderTopWidth: 1,
    borderTopColor: COLORS.WhiteRGBA15,
  },
  payBtn: {
    backgroundColor: COLORS.Orange,
    paddingVertical: SPACING.space_15,
    borderRadius: BORDERRADIUS.radius_25,
    alignItems: 'center',
    elevation: 10,
    shadowColor: COLORS.Orange,
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  payBtnText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
});

export default PaymentScreen;
