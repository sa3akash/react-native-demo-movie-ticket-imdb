import React, {useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  Image,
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

const SNACK_DATA = [
  {
    id: 1,
    title: 'Salted Popcorn',
    subtitle: 'Large tub, classic salt',
    price: 12.0,
    image: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'Popcorn',
  },
  {
    id: 2,
    title: 'Caramel Popcorn',
    subtitle: 'Medium, sweet & crunchy',
    price: 14.5,
    image: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'Popcorn',
  },
  {
    id: 3,
    title: 'Coca Cola',
    subtitle: '500ml, chilled with ice',
    price: 6.0,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'Drinks',
  },
  {
    id: 4,
    title: 'Nacho Supreme',
    subtitle: 'With extra cheese dip',
    price: 10.0,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b81c9d23?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    category: 'Snacks',
  },
];

const SnackSelectionScreen = ({navigation, route}: any) => {
  const {ticketData, price: seatPrice} = route.params;
  const [quantities, setQuantities] = useState<{[key: number]: number}>({});
  const [totalSnackPrice, setTotalSnackPrice] = useState(0);

  const updateQuantity = (id: number, delta: number, price: number) => {
    setQuantities(prev => {
      const newQty = Math.max(0, (prev[id] || 0) + delta);
      const diff = (newQty - (prev[id] || 0)) * price;
      setTotalSnackPrice(current => current + diff);
      return {...prev, [id]: newQty};
    });
  };

  const handleContinue = () => {
    const selectedSnacks = SNACK_DATA.filter(s => quantities[s.id] > 0).map(s => ({
      ...s,
      quantity: quantities[s.id],
    }));

    navigation.navigate('Payment', {
      ticketData,
      seatPrice,
      snackPrice: totalSnackPrice,
      selectedSnacks,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.appHeaderContainer}>
        <AppHeader
          name="close"
          header={'Select Snacks'}
          action={() => navigation.goBack()}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Add some flavor to your movie!</Text>
        
        {SNACK_DATA.map((item) => (
          <View key={item.id} style={styles.snackCard}>
            <Image source={{uri: item.image}} style={styles.snackImage} />
            <View style={styles.infoContainer}>
              <Text style={styles.snackTitle}>{item.title}</Text>
              <Text style={styles.snackSubtitle}>{item.subtitle}</Text>
              <Text style={styles.snackPrice}>${item.price.toFixed(2)}</Text>
            </View>
            <View style={styles.counterContainer}>
              <TouchableOpacity
                onPress={() => updateQuantity(item.id, -1, item.price)}
                style={[styles.counterBtn, {borderColor: COLORS.WhiteRGBA15}]}>
                <CustomIcon name="minus" style={styles.counterIcon} />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantities[item.id] || 0}</Text>
              <TouchableOpacity
                onPress={() => updateQuantity(item.id, 1, item.price)}
                style={[styles.counterBtn, {backgroundColor: COLORS.Orange, borderColor: COLORS.Orange}]}>
                <CustomIcon name="plus" style={styles.counterIcon} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
        
        <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Seats Subtotal</Text>
                <Text style={styles.summaryValue}>${seatPrice.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Snacks Subtotal</Text>
                <Text style={styles.summaryValue}>${totalSnackPrice.toFixed(2)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total Payable</Text>
                <Text style={styles.totalValue}>${(seatPrice + totalSnackPrice).toFixed(2)}</Text>
            </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
          <Text style={styles.continueBtnText}>Proceed to Payment</Text>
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
    fontSize: FONTSIZE.size_20,
    color: COLORS.White,
    marginBottom: SPACING.space_24,
  },
  snackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.DarkGrey,
    borderRadius: BORDERRADIUS.radius_20,
    padding: SPACING.space_15,
    marginBottom: SPACING.space_20,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
  },
  snackImage: {
    width: 70,
    height: 70,
    borderRadius: BORDERRADIUS.radius_15,
  },
  infoContainer: {
    flex: 1,
    marginLeft: SPACING.space_15,
    gap: 4,
  },
  snackTitle: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  snackSubtitle: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA32,
  },
  snackPrice: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_14,
    color: COLORS.Orange,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_15,
  },
  counterBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterIcon: {
    fontSize: 12,
    color: COLORS.White,
  },
  quantityText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
    minWidth: 15,
    textAlign: 'center',
  },
  summaryCard: {
      backgroundColor: COLORS.DarkGrey,
      borderRadius: BORDERRADIUS.radius_20,
      padding: SPACING.space_24,
      marginTop: SPACING.space_10,
      borderWidth: 1,
      borderColor: COLORS.WhiteRGBA15,
      borderStyle: 'dashed',
  },
  summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
  },
  summaryLabel: {
      fontFamily: FONTFAMILY.poppins_regular,
      fontSize: FONTSIZE.size_12,
      color: COLORS.WhiteRGBA75,
  },
  summaryValue: {
      fontFamily: FONTFAMILY.poppins_medium,
      fontSize: FONTSIZE.size_12,
      color: COLORS.White,
  },
  divider: {
      height: 1,
      backgroundColor: COLORS.WhiteRGBA15,
      marginVertical: 12,
  },
  totalLabel: {
      fontFamily: FONTFAMILY.poppins_semibold,
      fontSize: FONTSIZE.size_16,
      color: COLORS.White,
  },
  totalValue: {
      fontFamily: FONTFAMILY.poppins_bold,
      fontSize: FONTSIZE.size_18,
      color: COLORS.Orange,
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
  continueBtn: {
    backgroundColor: COLORS.Orange,
    paddingVertical: SPACING.space_15,
    borderRadius: BORDERRADIUS.radius_25,
    alignItems: 'center',
  },
  continueBtnText: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
});

export default SnackSelectionScreen;
