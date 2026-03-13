import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import {
  COLORS,
  FONTFAMILY,
  SPACING,
} from '../themes/theme';
import CategoryHeader from './CategoryHeader';
import {baseImagePath} from '../api/apiCall';

const CAST_DATA = [
  {id: 73457, name: 'Chris Pratt', profile_path: '/8qY8NisT7D2asqB2c4Fm6b3lH8r.jpg'},
  {id: 1245, name: 'Scarlett Johansson', profile_path: '/69Sns8WoETA6u29Y2vvivC4snvM.jpg'},
  {id: 3223, name: 'Robert Downey Jr.', profile_path: '/5q6baXz6p2N4Fmgc3o24A4z5k7A.jpg'},
  {id: 1136406, name: 'Tom Holland', profile_path: '/2qh2D4Zma6Xm97799aj67v9o0oP.jpg'},
  {id: 12835, name: 'Zendaya', profile_path: '/86Xp9S4I8Mv0uX3Xy3y3y3y3y3y.jpg'},
];

const CastSection = ({navigation}: any) => {
  return (
    <View style={styles.container}>
      <CategoryHeader title="Trending Stars" />
      <FlatList
        data={CAST_DATA}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation?.navigate('ActorDetails', {id: item.id})}>
            <View style={styles.imageContainer}>
                <Image 
                    source={{uri: baseImagePath('w185', item.profile_path)}} 
                    style={styles.castImage} 
                />
            </View>
            <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.space_24,
  },
  listContent: {
    paddingHorizontal: SPACING.space_24,
    gap: SPACING.space_20,
  },
  card: {
    alignItems: 'center',
    width: 80,
  },
  imageContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: COLORS.Orange,
    padding: 2,
    marginBottom: 8,
  },
  castImage: {
    width: '100%',
    height: '100%',
    borderRadius: 35,
    backgroundColor: COLORS.DarkGrey,
  },
  name: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: 10,
    color: COLORS.White,
    textAlign: 'center',
  },
});

export default CastSection;
