import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  FlatList,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { COLORS, SPACING } from '../themes/theme';
import { searchMoviesList } from '../api/data';
import InputHeader from '../components/InputHeader';
import SubMovieCard from '../components/SubMovieCard';
import { baseImagePath } from '../api/apiCall';
import { useRoute } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const SearchScreen = ({ navigation }: any) => {
  const [searchList, setSearchList] = useState<any>([]);
  const route: any = useRoute();

  const searchMoviesFunction = async (name: string) => {
    try {
      const response = await searchMoviesList(name);
      setSearchList(response.results);
    } catch (error) {
      console.error('Something went wrong in searchMoviesFunction', error);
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

      <View>
        <FlatList
          data={searchList}
          keyExtractor={(item: any) => item.id.toString()}
          numColumns={2}
          ListHeaderComponent={
            <View style={styles.InputHeaderContainer}>
              <InputHeader searchHandler={searchMoviesFunction} />
            </View>
          }
          contentContainerStyle={styles.centerContainer}
          renderItem={({ item }) => (
            <SubMovieCard
              shouldMarginatedAround={true}
              shouldMarginatedEnd={false}
              cardWidth={width / 2 - SPACING.space_12 * 2}
              title={item.original_title}
              imageUrl={baseImagePath('w342', item.poster_path)}
              isFirstCard={false}
              isLastCard={false}
              handlePress={() => {
                navigation.navigate('MovieDetails', {
                  movieId: item.id,
                  movieTitle: item.original_title,
                });
              }}
            />
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    width: width,
    alignItems: 'center',
    backgroundColor: COLORS.Black,
  },
  InputHeaderContainer: {
    display: 'flex',
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_28,
    marginBottom: SPACING.space_28,
  },
  centerContainer: {
    alignItems: 'center',
  },
});

export default SearchScreen;
