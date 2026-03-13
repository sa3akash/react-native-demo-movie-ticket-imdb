import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {COLORS, FONTFAMILY, FONTSIZE, SPACING} from '../themes/theme';
import {searchMoviesList} from '../api/data';
import InputHeader from '../components/InputHeader';
import SubMovieCard from '../components/SubMovieCard';
import {baseImagePath} from '../api/apiCall';
import {useRoute} from '@react-navigation/native';
import CustomIcon from '../components/CustomIcon';

const {width} = Dimensions.get('window');

const SearchScreen = ({navigation}: any) => {
  const [searchList, setSearchList] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const route: any = useRoute();

  const searchMoviesFunction = async (name: string) => {
    if (!name.trim()) {
      setSearchList([]);
      return;
    }
    setLoading(true);
    try {
      const response = await searchMoviesList(name);
      setSearchList(response.results);
    } catch (error) {
      console.error('Something went wrong in searchMoviesFunction', error);
      setSearchList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (route.params?.search) {
      searchMoviesFunction(route.params.search);
    }
  }, [route.params?.search]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <FlatList
        data={searchList}
        keyExtractor={(item: any) => item.id.toString()}
        numColumns={2}
        ListHeaderComponent={
          <View style={styles.InputHeaderContainer}>
            <InputHeader searchHandler={searchMoviesFunction} />
          </View>
        }
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <CustomIcon name="search" size={60} color={COLORS.WhiteRGBA15} />
              <Text style={styles.emptyText}>
                {searchList.length === 0 && !loading
                  ? 'Find your favorite movies'
                  : 'No results found'}
              </Text>
            </View>
          ) : null
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({item}) => (
          <View style={styles.cardWrapper}>
            <SubMovieCard
              cardWidth={width / 2 - SPACING.space_24 - SPACING.space_10}
              title={item.original_title || item.original_name}
              imageUrl={baseImagePath('w342', item.poster_path)}
              handlePress={() => {
                navigation.navigate('MovieDetails', {
                  movieId: item.id,
                  movieTitle: item.original_title || item.original_name,
                });
              }}
            />
          </View>
        )}
      />

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={COLORS.Orange} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  InputHeaderContainer: {
    paddingHorizontal: SPACING.space_24,
    marginTop: SPACING.space_28,
    marginBottom: SPACING.space_20,
  },
  listContainer: {
    paddingBottom: SPACING.space_24,
  },
  cardWrapper: {
    flex: 0.5,
    paddingHorizontal: SPACING.space_24 / 2,
    marginBottom: SPACING.space_20,
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    marginTop: width / 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.space_15,
  },
  emptyText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_16,
    color: COLORS.WhiteRGBA32,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SearchScreen;
