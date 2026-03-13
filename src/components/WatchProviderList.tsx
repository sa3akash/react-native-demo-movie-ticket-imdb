import React from 'react';
import {Text, View, StyleSheet, Image, FlatList} from 'react-native';
import {COLORS, FONTFAMILY, FONTSIZE, SPACING} from '../themes/theme';

interface Provider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
}

interface WatchProviderListProps {
  providers: {
    flatrate?: Provider[];
    rent?: Provider[];
    buy?: Provider[];
  };
}

const WatchProviderList: React.FC<WatchProviderListProps> = ({providers}) => {
  if (!providers.flatrate && !providers.rent && !providers.buy) return null;

  const renderSection = (title: string, data?: Provider[]) => {
    if (!data || data.length === 0) return null;
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <FlatList
          data={data}
          keyExtractor={item => item.provider_id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({item}) => (
            <View style={styles.logoContainer}>
              <Image
                source={{uri: `https://image.tmdb.org/t/p/original${item.logo_path}`}}
                style={styles.logo}
              />
              <Text style={styles.providerName} numberOfLines={1}>{item.provider_name}</Text>
            </View>
          )}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {renderSection('Stream', providers.flatrate)}
      {renderSection('Rent', providers.rent)}
      {renderSection('Buy', providers.buy)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.space_10,
  },
  section: {
    marginBottom: SPACING.space_15,
  },
  sectionTitle: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA50,
    marginBottom: SPACING.space_8,
    marginHorizontal: SPACING.space_36,
  },
  logoContainer: {
    alignItems: 'center',
    marginHorizontal: SPACING.space_8,
    width: 60,
  },
  logo: {
    width: 45,
    height: 45,
    borderRadius: 8,
    backgroundColor: COLORS.WhiteRGBA15,
  },
  providerName: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: 8,
    color: COLORS.WhiteRGBA32,
    marginTop: 4,
    textAlign: 'center',
  },
});

export default WatchProviderList;
