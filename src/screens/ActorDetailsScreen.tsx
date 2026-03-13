import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Dimensions,
} from 'react-native';
import { getPersonCreditsList, getPersonDetailsList } from '../api/data';
import { baseImagePath } from '../api/apiCall';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';
import AppHeader from '../components/AppHeader';
import CategoryHeader from '../components/CategoryHeader';
import SubMovieCard from '../components/SubMovieCard';

const { width } = Dimensions.get('window');

const ActorDetailsScreen = ({ navigation, route }: any) => {
  const [actorData, setActorData] = useState<any>(undefined);
  const [actorCredits, setActorCredits] = useState<any>(undefined);

  useEffect(() => {
    (async () => {
      const tempActorData = await getPersonDetailsList(route.params.personId);
      setActorData(tempActorData);

      const tempActorCredits = await getPersonCreditsList(route.params.personId);
      setActorCredits(
        tempActorCredits.cast.sort(
          (a: any, b: any) => b.popularity - a.popularity,
        ),
      );
    })();
  }, [route.params.personId]);

  if (actorData === undefined && actorData === null) {
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        <View style={styles.appHeaderContainer}>
          <AppHeader
            name="close"
            header={'Actor Details'}
            action={() => navigation.goBack()}
          />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.Orange} />
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      bounces={false}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar hidden />
      <View style={styles.appHeaderContainer}>
        <AppHeader
          name="close"
          header={actorData?.name}
          action={() => navigation.goBack()}
        />
      </View>

      <View style={styles.profileContainer}>
        <Image
          source={{ uri: baseImagePath('h632', actorData?.profile_path) }}
          style={styles.profileImage}
        />
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{actorData?.name}</Text>
          <Text style={styles.birthday}>
            Born: {actorData?.birthday || 'N/A'}
          </Text>
          <Text style={styles.placeOfBirth}>
            {actorData?.place_of_birth || 'N/A'}
          </Text>
        </View>
      </View>

      <View style={styles.bioContainer}>
        <CategoryHeader title="Biography" />
        <Text style={styles.bioText} numberOfLines={10}>
          {actorData?.biography || 'No biography available.'}
        </Text>
      </View>

      <View>
        <CategoryHeader title="Filmography" />
        <FlatList
          data={actorCredits}
          keyExtractor={(item: any) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.creditsContainer}
          renderItem={({ item, index }) => (
            <SubMovieCard
              title={item.title || item.name}
              imageUrl={baseImagePath('w342', item.poster_path)}
              shouldMarginatedEnd={true}
              cardWidth={width / 3}
              isFirstCard={index === 0}
              isLastCard={index === actorCredits?.length - 1}
              handlePress={() => {
                navigation.push('MovieDetails', {
                  movieId: item.id,
                  movieTitle: item.title || item.name,
                });
              }}
            />
          )}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  appHeaderContainer: {
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_20 * 2,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.space_24,
    gap: SPACING.space_20,
  },
  profileImage: {
    width: width * 0.35,
    aspectRatio: 2 / 3,
    borderRadius: SPACING.space_20,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_20,
    color: COLORS.White,
  },
  birthday: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
    marginTop: SPACING.space_4,
  },
  placeOfBirth: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA32,
    marginTop: SPACING.space_2,
  },
  bioContainer: {
    paddingHorizontal: SPACING.space_36,
    marginBottom: SPACING.space_20,
  },
  bioText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
    lineHeight: 20,
  },
  creditsContainer: {
    gap: SPACING.space_24,
    paddingBottom: SPACING.space_36,
  },
});

export default ActorDetailsScreen;
