import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  ImageBackground,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../themes/theme';
import AppHeader from '../components/AppHeader';
import LinearGradient from 'react-native-linear-gradient';
import CustomIcon from '../components/CustomIcon';

const {width} = Dimensions.get('window');

const TicketScreen = ({navigation, route}: any) => {
  // Enhanced Mock Data for Realism
  const ticketData = route?.params?.ticketData || {
    title: 'Avatar: The Way of Water',
    poster: 'https://image.tmdb.org/t/p/w780/t692Zqy9p9vJ7pS4C5Bv24dbS9z.jpg',
    date: 'Dec 15, 2024',
    time: '18:30',
    hall: 'Hall A',
    row: 'G',
    seats: '07, 08',
    cinema: 'Grand Cinema IMAX',
    orderId: '#AMC-99821BB',
    price: '$30.00',
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      {/* Immersive Background */}
      <ImageBackground
        source={{uri: ticketData.poster}}
        style={styles.fullScreenBG}
        blurRadius={50}>
        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.9)']}
          style={styles.fullScreenGradient}>
          
          <View style={styles.appHeaderContainer}>
            <AppHeader
              name="close"
              header={'My Ticket'}
              action={() => navigation.goBack()}
            />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContainer}>
            
            <View style={styles.ticketCard}>
              {/* Top Section: Movie Image & Basic Info */}
              <ImageBackground
                source={{uri: ticketData.poster}}
                style={styles.ticketHeader}
                imageStyle={styles.headerImage}>
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.8)']}
                  style={styles.headerGradient}>
                  <View style={styles.titleWrapper}>
                    <Text style={styles.cinemaName}>{ticketData.cinema}</Text>
                    <Text style={styles.movieTitle} numberOfLines={2}>
                      {ticketData.title}
                    </Text>
                  </View>
                </LinearGradient>
              </ImageBackground>

              {/* Separator Section: Smooth Cutouts */}
              <View style={styles.cutoutRow}>
                <View style={styles.leftCircularCutout} />
                <View style={styles.dottedLine} />
                <View style={styles.rightCircularCutout} />
              </View>

              {/* Bottom Section: Details & QR */}
              <View style={styles.ticketDetails}>
                <View style={styles.detailsGrid}>
                  <View style={styles.detailItem}>
                    <Text style={styles.label}>Date</Text>
                    <Text style={styles.value}>{ticketData.date}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.label}>Time</Text>
                    <Text style={styles.value}>{ticketData.time}</Text>
                  </View>
                </View>

                <View style={[styles.detailsGrid, {marginTop: SPACING.space_20}]}>
                  <View style={styles.detailItem}>
                    <Text style={styles.label}>Hall</Text>
                    <Text style={styles.value}>{ticketData.hall}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.label}>Row</Text>
                    <Text style={styles.value}>{ticketData.row}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.label}>Seats</Text>
                    <Text style={styles.value}>{ticketData.seats}</Text>
                  </View>
                </View>

                {/* Additional Realistic Metadata */}
                <View style={styles.metaRow}>
                   <View style={styles.detailItem}>
                    <Text style={styles.label}>Price</Text>
                    <Text style={styles.value}>{ticketData.price}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.label}>Order ID</Text>
                    <Text style={styles.value}>{ticketData.orderId}</Text>
                  </View>
                </View>

                <View style={styles.barcodeSection}>
                  <Text style={styles.scanText}>Scan at Entrance</Text>
                  <View style={styles.qrWrapper}>
                    <Image
                      source={{
                        uri: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${ticketData.orderId}`,
                      }}
                      style={styles.qrCode}
                    />
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fullScreenBG: {
    flex: 1,
    width: '100%',
  },
  fullScreenGradient: {
    flex: 1,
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
  ticketCard: {
    backgroundColor: 'rgba(25, 25, 25, 0.95)', // Dark paper-like feel
    borderRadius: BORDERRADIUS.radius_25,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
    elevation: 10,
    shadowColor: COLORS.Black,
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  ticketHeader: {
    width: '100%',
    aspectRatio: 1,
    justifyContent: 'flex-end',
  },
  headerImage: {
    opacity: 0.9,
  },
  headerGradient: {
    height: '60%',
    width: '100%',
    justifyContent: 'flex-end',
    padding: SPACING.space_24,
  },
  titleWrapper: {
    alignItems: 'center',
  },
  cinemaName: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.Orange,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: SPACING.space_4,
  },
  movieTitle: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_24,
    color: COLORS.White,
    textAlign: 'center',
  },
  cutoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    backgroundColor: 'transparent',
  },
  leftCircularCutout: {
    height: 40,
    width: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.8)', // Matches parent gradient
    marginLeft: -10,
  },
  rightCircularCutout: {
    height: 40,
    width: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.8)',
    marginRight: -10,
    marginLeft: 'auto',
  },
  dottedLine: {
    flex: 1,
    height: 1,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
    borderStyle: 'dashed',
    marginHorizontal: SPACING.space_10,
  },
  ticketDetails: {
    padding: SPACING.space_24,
    paddingTop: SPACING.space_10,
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  label: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA32,
    marginBottom: SPACING.space_4,
  },
  value: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.space_20,
    paddingTop: SPACING.space_20,
    borderTopWidth: 1,
    borderTopColor: COLORS.WhiteRGBA15,
  },
  barcodeSection: {
    marginTop: SPACING.space_32,
    alignItems: 'center',
  },
  scanText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA32,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: SPACING.space_15,
  },
  qrWrapper: {
    backgroundColor: COLORS.White,
    padding: SPACING.space_15,
    borderRadius: BORDERRADIUS.radius_15,
    elevation: 5,
  },
  qrCode: {
    width: 130,
    height: 130,
  },
});

export default TicketScreen;