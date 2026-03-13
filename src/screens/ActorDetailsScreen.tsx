import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import {
  getPersonDetailsList,
  getPersonExternalIds,
  getPersonImages,
  getPersonMovieCredits,
  getPersonTVCredits,
} from '../api/data';
import { baseImagePath } from '../api/apiCall';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';
import AppHeader from '../components/AppHeader';
import CategoryHeader from '../components/CategoryHeader';
import SubMovieCard from '../components/SubMovieCard';
import ExternalLinks from '../components/ExternalLinks';
import MediaModal from '../components/MediaModal';

const { width } = Dimensions.get('window');

const ActorDetailsScreen = ({ navigation, route }: any) => {
  const [actorData, setActorData] = useState<any>(undefined);
  const [movieCredits, setMovieCredits] = useState<any>(undefined);
  const [tvCredits, setTVCredits] = useState<any>(undefined);
  const [externalIds, setExternalIds] = useState<any>(undefined);
  const [actorImages, setActorImages] = useState<any>(undefined);

  const [modalVisible, setModalVisible] = useState(false);
  const [initialImageIndex, setInitialImageIndex] = useState(0);

  useEffect(() => {
    (async () => {
      const [details, movieC, tvC, externals, images] = await Promise.all([
        getPersonDetailsList(route.params.personId),
        getPersonMovieCredits(route.params.personId),
        getPersonTVCredits(route.params.personId),
        getPersonExternalIds(route.params.personId),
        getPersonImages(route.params.personId),
      ]);

      setActorData(details);
      setMovieCredits(movieC.cast.sort((a: any, b: any) => b.popularity - a.popularity));
      setTVCredits(tvC.cast.sort((a: any, b: any) => b.popularity - a.popularity));
      setExternalIds(externals);
      setActorImages(images.profiles);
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
          {actorData?.deathday && (
            <Text style={styles.birthday}>
              Died: {actorData?.deathday}
            </Text>
          )}
          <Text style={styles.placeOfBirth}>
            {actorData?.place_of_birth || 'N/A'}
          </Text>
          <ExternalLinks
            imdbId={externalIds?.imdb_id}
            facebookId={externalIds?.facebook_id}
            instagramId={externalIds?.instagram_id}
            twitterId={externalIds?.twitter_id}
          />
        </View>
      </View>

      <View style={styles.bioContainer}>
        <CategoryHeader title="Biography" />
        <Text style={styles.bioText} numberOfLines={10}>
          {actorData?.biography || 'No biography available.'}
        </Text>
      </View>

      {actorImages?.length > 0 && (
        <View>
          <CategoryHeader title="Photos" />
          <FlatList
            data={actorImages}
            keyExtractor={(item: any) => item?.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.creditsContainer}
            renderItem={({item, index}) => (
              <TouchableOpacity
                onPress={() => {
                  setInitialImageIndex(index);
                  setModalVisible(true);
                }}
                style={[
                  styles.galleryImageContainer,
                  index === 0 ? {marginLeft: SPACING.space_36} : {},
                  index === actorImages.length - 1 ? {marginRight: SPACING.space_36} : {},
                ]}>
                <Image
                  source={{uri: baseImagePath('w342', item.file_path)}}
                  style={styles.galleryImage}
                />
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {movieCredits?.length > 0 && (
        <View>
          <CategoryHeader title="Movie Credits" />
          <FlatList
            data={movieCredits}
            keyExtractor={(item: any) => item.id.toString() + '-movie'}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.creditsContainer}
            renderItem={({ item, index }) => (
              <SubMovieCard
                title={item.title}
                imageUrl={baseImagePath('w342', item.poster_path)}
                shouldMarginatedEnd={true}
                cardWidth={width / 3}
                isFirstCard={index === 0}
                isLastCard={index === movieCredits?.length - 1}
                handlePress={() => {
                  navigation.push('MovieDetails', {
                    movieId: item.id,
                    movieTitle: item.title,
                  });
                }}
              />
            )}
          />
        </View>
      )}

      {tvCredits?.length > 0 && (
        <View>
          <CategoryHeader title="TV Credits" />
          <FlatList
            data={tvCredits}
            keyExtractor={(item: any) => item.id.toString() + '-tv'}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.creditsContainer}
            renderItem={({ item, index }) => (
              <SubMovieCard
                title={item.name}
                imageUrl={baseImagePath('w342', item.poster_path)}
                shouldMarginatedEnd={true}
                cardWidth={width / 3}
                isFirstCard={index === 0}
                isLastCard={index === tvCredits?.length - 1}
                handlePress={() => {
                  navigation.push('TVDetails', {
                    tvId: item.id,
                    tvTitle: item.name,
                  });
                }}
              />
            )}
          />
        </View>
      )}

      <MediaModal
        isOpen={modalVisible}
        onClose={() => setModalVisible(false)}
        type="image"
        images={actorImages}
        initialIndex={initialImageIndex}
      />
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
    gap: SPACING.space_36,
  },
  galleryImageContainer: {
    width: width * 0.4,
    aspectRatio: 2 / 3,
    borderRadius: SPACING.space_15,
    overflow: 'hidden',
    backgroundColor: COLORS.WhiteRGBA15,
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
});

export default ActorDetailsScreen;
