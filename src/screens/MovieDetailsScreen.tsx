import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  StatusBar,
  ImageBackground,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { BORDERRADIUS, COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';
import {
  getMovieCastDetailsList,
  getMovieDetailsList,
  getMovieImagesList,
  getMovieVideosList,
  getSimilarMoviesList,
  getMovieReviews,
  getMovieRecommendations,
  getMovieWatchProvidersList,
  getMovieExternalIds,
} from '../api/data';
import ReviewCard from '../components/ReviewCard';
import WatchProviderList from '../components/WatchProviderList';
import ExternalLinks from '../components/ExternalLinks';
import { baseImagePath } from '../api/apiCall';
import AppHeader from '../components/AppHeader';
import LinearGradient from 'react-native-linear-gradient';
import CustomIcon from '../components/CustomIcon';
import CategoryHeader from '../components/CategoryHeader';
import CastCard from '../components/CastCard';
import SubMovieCard from '../components/SubMovieCard';
import MediaModal from '../components/MediaModal';

const { width } = Dimensions.get('window');

const MovieDetailsScreen = ({ navigation, route }: any) => {
  const { movieId } = route.params;
  const [movieData, setMovieData] = useState<any>(undefined);
  const [movieCastData, setMovieCastData] = useState<any>(undefined);
  const [similarMoviesList, setSimilarMoviesList] = useState<any>(undefined);
  const [movieImagesData, setMovieImagesData] = useState<any>(undefined);
  const [movieVideosData, setMovieVideosData] = useState<any>(undefined);
  const [recommendationsList, setRecommendationsList] =
    useState<any>(undefined);
  const [movieReviewsData, setMovieReviewsData] = useState<any>(undefined);
  const [watchProviders, setWatchProviders] = useState<any>(undefined);
  const [externalIds, setExternalIds] = useState<any>(undefined);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<'image' | 'video'>('image');
  const [initialImageIndex, setInitialImageIndex] = useState(0);
  const [selectedVideoKey, setSelectedVideoKey] = useState('');

  useEffect(() => {
    (async () => {
      const [
        details,
        cast,
        images,
        videos,
        similar,
        recommendations,
        reviews,
        providers,
        externals,
      ] = await Promise.all([
        getMovieDetailsList(movieId),
        getMovieCastDetailsList(movieId),
        getMovieImagesList(movieId),
        getMovieVideosList(movieId),
        getSimilarMoviesList(movieId),
        getMovieRecommendations(movieId),
        getMovieReviews(movieId),
        getMovieWatchProvidersList(movieId),
        getMovieExternalIds(movieId),
      ]);

      setMovieData(details);
      setMovieCastData(cast.cast);
      setMovieImagesData(images.backdrops);
      setMovieVideosData(videos.results);
      setSimilarMoviesList(similar.results);
      setRecommendationsList(recommendations.results);
      setMovieReviewsData(reviews.results);
      setWatchProviders(
        providers.results?.US ||
          providers.results?.IN ||
          Object.values(providers.results || {})[0],
      );
      setExternalIds(externals);
    })();
  }, [movieId]);

  if (
    movieData === undefined ||
    movieData === null ||
    movieCastData === undefined ||
    movieCastData === null
  ) {
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        <View style={styles.appHeaderContainer}>
          <AppHeader
            name="close"
            header={''}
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

      <MediaModal
        isOpen={modalVisible}
        onClose={() => setModalVisible(false)}
        type={modalType}
        images={movieImagesData}
        initialIndex={initialImageIndex}
        videoKey={selectedVideoKey}
      />

      <View>
        <ImageBackground
          source={{
            uri: baseImagePath('w780', movieData?.backdrop_path),
          }}
          style={styles.imageBG}
        >
          <LinearGradient
            colors={['transparent', COLORS.Black]}
            style={styles.linearGradient}
          >
            <View style={styles.appHeaderContainer}>
              <AppHeader
                name="close"
                header={''}
                action={() => navigation.goBack()}
              />
            </View>
          </LinearGradient>
        </ImageBackground>
        <View style={styles.imageHeaderBar} />
        <Image
          source={{ uri: baseImagePath('w342', movieData?.poster_path) }}
          style={styles.cardImage}
        />
      </View>

      <View style={styles.timeContainer}>
        <CustomIcon name="clock" style={styles.clockIcon} />
        <Text style={styles.runtimeText}>
          {Math.floor(movieData?.runtime / 60)}h {movieData?.runtime % 60}m
        </Text>
      </View>

      <View>
        <Text style={styles.title}>{movieData?.original_title}</Text>
        {movieData?.genres && (
          <View style={styles.genreContainer}>
            {movieData?.genres.map((item: any) => {
              return (
                <View key={item.id} style={styles.genreBox}>
                  <Text style={styles.genreText}>{item.name}</Text>
                </View>
              );
            })}
          </View>
        )}
        {movieData?.tagline && (
          <Text style={styles.tagline}>{movieData?.tagline}</Text>
        )}
        <ExternalLinks
          imdbId={externalIds?.imdb_id}
          facebookId={externalIds?.facebook_id}
          instagramId={externalIds?.instagram_id}
          twitterId={externalIds?.twitter_id}
        />
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.rateContainer}>
          <CustomIcon name="star" style={styles.starIcon} />
          <Text style={styles.runtimeText}>
            {movieData?.vote_average.toFixed(1)} ({movieData?.vote_count})
          </Text>
          <Text style={styles.runtimeText}>
            &nbsp;/&nbsp;{movieData?.release_date.substring(0, 4)}
          </Text>
        </View>
        <CategoryHeader title="Storyline" />
        <Text style={styles.descriptionText}>{movieData?.overview}</Text>
        <WatchProviderList providers={watchProviders || {}} />
      </View>

      {movieData?.production_countries?.length > 0 ||
      movieData?.spoken_languages?.length > 0 ? (
        <View style={styles.extraContainer}>
          <View style={styles.extraItem}>
            <Text style={styles.extraTitle}>Country</Text>
            <Text style={styles.extraValue}>
              {movieData?.production_countries
                ?.map((c: any) => c.name)
                .join(', ')}
            </Text>
          </View>
          <View style={styles.extraItem}>
            <Text style={styles.extraTitle}>Language</Text>
            <Text style={styles.extraValue}>
              {movieData?.spoken_languages?.map((l: any) => l.name).join(', ')}
            </Text>
          </View>
        </View>
      ) : null}

      <View style={styles.extraContainer}>
        <View style={styles.extraItem}>
          <Text style={styles.extraTitle}>Status</Text>
          <Text style={styles.extraValue}>{movieData?.status}</Text>
        </View>
        <View style={styles.extraItem}>
          <Text style={styles.extraTitle}>Budget</Text>
          <Text style={styles.extraValue}>
            {movieData?.budget > 0
              ? `$${(movieData?.budget / 1000000).toFixed(1)}M`
              : 'N/A'}
          </Text>
        </View>
        <View style={styles.extraItem}>
          <Text style={styles.extraTitle}>Revenue</Text>
          <Text style={styles.extraValue}>
            {movieData?.revenue > 0
              ? `$${(movieData?.revenue / 1000000).toFixed(1)}M`
              : 'N/A'}
          </Text>
        </View>
      </View>

      <View>
        <CategoryHeader title="Cast" />
        <FlatList
          data={movieCastData}
          keyExtractor={(item: any) => item.id}
          horizontal
          contentContainerStyle={styles.listContentContainer}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <CastCard
              cardWidth={80}
              imagePath={baseImagePath('w185', item.profile_path)}
              title={item.original_name}
              subtitle={item.character}
              handlePress={() => {
                navigation.push('ActorDetails', {
                  personId: item.id,
                  personName: item.original_name,
                });
              }}
            />
          )}
        />

        {movieReviewsData?.length > 0 && (
          <View>
            <CategoryHeader title="Reviews" />
            <FlatList
              data={movieReviewsData}
              keyExtractor={(item: any) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.listContentContainer}
              renderItem={({ item }) => (
                <ReviewCard
                  author={item.author}
                  avatarPath={item.author_details?.avatar_path}
                  rating={item.author_details?.rating}
                  content={item.content}
                  createdAt={item.created_at}
                />
              )}
            />
          </View>
        )}

        {movieImagesData?.length > 0 ? (
          <View>
            <CategoryHeader title="Gallery" />
            <FlatList
              data={movieImagesData}
              keyExtractor={(item: any, index: number) => index.toString()}
              horizontal
              contentContainerStyle={styles.listContentContainer}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  onPress={() => {
                    setModalType('image');
                    setInitialImageIndex(index);
                    setModalVisible(true);
                  }}
                  style={styles.galleryImageContainer}
                >
                  <Image
                    source={{ uri: baseImagePath('w342', item.file_path) }}
                    style={styles.galleryImage}
                  />
                </TouchableOpacity>
              )}
            />
          </View>
        ) : null}

        {movieVideosData?.length > 0 ? (
          <View>
            <CategoryHeader title="Videos & Trailers" />
            <FlatList
              data={movieVideosData}
              keyExtractor={(item: any) => item.id}
              horizontal
              contentContainerStyle={styles.listContentContainer}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    setModalType('video');
                    setSelectedVideoKey(item.key);
                    setModalVisible(true);
                  }}
                >
                  <View style={styles.videoCard}>
                    <Image
                      source={{
                        uri: `https://img.youtube.com/vi/${item.key}/mqdefault.jpg`,
                      }}
                      style={styles.videoThumbnail}
                    />
                    <CustomIcon name="radio" style={styles.playIcon} />
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        ) : null}

        {similarMoviesList?.length > 0 ? (
          <View>
            <CategoryHeader title="Similar Movies" />
            <FlatList
              data={similarMoviesList}
              keyExtractor={(item: any) => item.id}
              horizontal
              contentContainerStyle={styles.listContentContainer}
              renderItem={({ item }) => (
                <SubMovieCard
                  title={item.original_title}
                  imageUrl={baseImagePath('w342', item.poster_path)}
                  cardWidth={width / 3}
                  handlePress={() => {
                    navigation.push('MovieDetails', {
                      movieId: item.id,
                      movieTitle: item.original_title,
                    });
                  }}
                />
              )}
            />
          </View>
        ) : null}

        {recommendationsList?.length > 0 ? (
          <View>
            <CategoryHeader title="Recommended for You" />
            <FlatList
              data={recommendationsList}
              keyExtractor={(item: any) => item.id}
              horizontal
              contentContainerStyle={styles.listContentContainer}
              renderItem={({ item }) => (
                <SubMovieCard
                  title={item.original_title}
                  imageUrl={baseImagePath('w342', item.poster_path)}
                  cardWidth={width / 3}
                  handlePress={() => {
                    navigation.push('MovieDetails', {
                      movieId: item.id,
                      movieTitle: item.original_title,
                    });
                  }}
                />
              )}
            />
          </View>
        ) : null}

        <View style={styles.buttonBG}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('SeatBooking', {
                movieId: movieData?.id,
                movieTitle: movieData?.original_title,
                posterPath: movieData?.poster_path,
              });
            }}
          >
            <Text style={styles.buttonText}>Select Seats</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  loadingContainer: {
    flex: 1,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  scrollViewContainer: {
    flex: 1,
  },
  appHeaderContainer: {
    marginHorizontal: SPACING.space_24,
    marginTop: SPACING.space_20 * 2,
  },
  imageBG: {
    width: '100%',
    aspectRatio: 3072 / 1727,
  },
  linearGradient: {
    height: '100%',
  },
  cardImage: {
    width: width * 0.4,
    aspectRatio: 200 / 300,
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
    borderRadius: SPACING.space_20,
  },
  imageHeaderBar: {
    flexDirection: 'row',
    marginHorizontal: SPACING.space_24,
    marginTop: SPACING.space_20 * 2,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: SPACING.space_15,
  },
  clockIcon: {
    fontSize: FONTSIZE.size_20,
    color: COLORS.WhiteRGBA32,
    marginRight: SPACING.space_8,
  },
  runtimeText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  title: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_24,
    color: COLORS.White,
    marginHorizontal: SPACING.space_24,
    marginVertical: SPACING.space_15,
    textAlign: 'center',
  },
  genreContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.space_24,
    gap: SPACING.space_10,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  genreBox: {
    paddingVertical: SPACING.space_4,
    paddingHorizontal: SPACING.space_10,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
    borderRadius: SPACING.space_20,
    backgroundColor: COLORS.WhiteRGBA15,
  },
  genreText: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA75,
  },
  tagline: {
    fontFamily: FONTFAMILY.poppins_thin,
    fontSize: FONTSIZE.size_14,
    fontStyle: 'italic',
    color: COLORS.White,
    marginHorizontal: SPACING.space_24,
    marginVertical: SPACING.space_15,
    textAlign: 'center',
  },
  infoContainer: {
    paddingHorizontal: SPACING.space_24,
  },
  rateContainer: {
    flexDirection: 'row',
    gap: SPACING.space_10,
    alignItems: 'center',
    marginBottom: SPACING.space_10,
  },
  starIcon: {
    fontSize: FONTSIZE.size_20,
    color: COLORS.Yellow,
  },
  descriptionText: {
    fontFamily: FONTFAMILY.poppins_light,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
    lineHeight: 22,
  },
  listContentContainer: {
    paddingHorizontal: SPACING.space_24,
    paddingBottom: SPACING.space_24,
    gap: 20,
  },
  buttonBG: {
    alignItems: 'center',
    marginVertical: SPACING.space_36,
  },
  buttonText: {
    borderRadius: BORDERRADIUS.radius_25,
    paddingHorizontal: SPACING.space_24,
    paddingVertical: SPACING.space_15,
    backgroundColor: COLORS.Orange,
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
  extraContainer: {
    paddingHorizontal: SPACING.space_24,
    marginVertical: SPACING.space_20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.space_20,
  },
  extraItem: {
    flex: 1,
  },
  extraTitle: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
    marginBottom: SPACING.space_4,
  },
  extraValue: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.White,
  },
  galleryImageContainer: {
    borderRadius: BORDERRADIUS.radius_15,
    overflow: 'hidden',
    backgroundColor: COLORS.Grey,
  },
  galleryImage: {
    width: 150,
    aspectRatio: 16 / 9,
  },
  videoCard: {
    width: 180,
    aspectRatio: 16 / 9,
    borderRadius: BORDERRADIUS.radius_15,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.Grey,
  },
  videoThumbnail: { width: '100%', height: '100%', position: 'absolute' },
  playIcon: { fontSize: FONTSIZE.size_30, color: COLORS.White },
});

export default MovieDetailsScreen;
