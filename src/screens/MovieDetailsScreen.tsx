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
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';
import {
  getMovieCastDetailsList,
  getMovieDetailsList,
  getMovieImagesList,
  getMovieVideosList,
  getSimilarMoviesList,
} from '../api/data';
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
  const [movieData, setMovieData] = useState<any>(undefined);
  const [movieCastData, setMovieCastData] = useState<any>(undefined);
  const [similarMoviesList, setSimilarMoviesList] = useState<any>(undefined);
  const [movieImagesData, setMovieImagesData] = useState<any>(undefined);
  const [movieVideosData, setMovieVideosData] = useState<any>(undefined);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<'image' | 'video'>('image');
  const [initialImageIndex, setInitialImageIndex] = useState(0);
  const [selectedVideoKey, setSelectedVideoKey] = useState('');

  useEffect(() => {
    (async () => {
      const tempMovieData = await getMovieDetailsList(route.params.movieId);
      setMovieData(tempMovieData);

      const tempMovieCastData = await getMovieCastDetailsList(
        route.params.movieId,
      );
      setMovieCastData(tempMovieCastData.cast);

      const tempSimilarMoviesData = await getSimilarMoviesList(
        route.params.movieId,
      );
      setSimilarMoviesList(tempSimilarMoviesData.results);

      const tempMovieImagesData = await getMovieImagesList(
        route.params.movieId,
      );
      setMovieImagesData(tempMovieImagesData.backdrops);

      const tempMovieVideosData = await getMovieVideosList(
        route.params.movieId,
      );
      setMovieVideosData(tempMovieVideosData.results);
    })();
  }, [route.params.movieId]);

  if (
    movieData === undefined &&
    movieData === null &&
    movieCastData === undefined &&
    movieCastData === null
  ) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollViewContainer}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.appHeaderContainer}>
          <AppHeader
            name="close"
            header={'Movie Details'}
            action={() => navigation.goBack()}
          />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.Orange} />
        </View>
      </ScrollView>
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
          {Math.floor(movieData?.runtime / 60)}h{' '}
          {Math.floor(movieData?.runtime % 60)}m
        </Text>
      </View>

      <View>
        <Text style={styles.title}>{movieData?.original_title}</Text>
        <View style={styles.genreContainer}>
          {movieData?.genres.map((item: any) => {
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => {
                  navigation.navigate('Search', {search: item.name});
                }}>
                <View style={styles.genreBox}>
                  <Text style={styles.genreText}>{item.name}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
        {movieData?.tagline ? (
          <Text style={styles.tagline}>{movieData?.tagline}</Text>
        ) : null}
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.rateContainer}>
          <CustomIcon name="star" style={styles.starIcon} />
          <Text style={styles.descriptionText}>
            {movieData?.vote_average.toFixed(1)} ({movieData?.vote_count})
          </Text>
          <Text style={styles.descriptionText}>
            {movieData?.release_date.substring(0, 4)}
          </Text>
        </View>
        <CategoryHeader title="Storyline" />
        <Text style={styles.descriptionText}>{movieData?.overview}</Text>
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
          contentContainerStyle={styles.castContainer}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <CastCard
              shouldMarginatedAround={true}
              cardWidth={80}
              isFirstCard={index === 0}
              isLastCard={index === movieCastData?.length - 1}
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

        {movieImagesData?.length > 0 ? (
          <View>
            <CategoryHeader title="Gallery" />
            <FlatList
              data={movieImagesData}
              keyExtractor={(item: any, index: number) => index.toString()}
              horizontal
              contentContainerStyle={styles.castContainer}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  onPress={() => {
                    setModalType('image');
                    setInitialImageIndex(index);
                    setModalVisible(true);
                  }}
                  style={[
                    styles.galleryImageContainer,
                    index === 0 ? { marginLeft: SPACING.space_24 } : {},
                    index === movieImagesData?.length - 1
                      ? { marginRight: SPACING.space_24 }
                      : {},
                  ]}
                >
                  <Image
                    source={{ uri: baseImagePath('w780', item.file_path) }}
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
              contentContainerStyle={styles.castContainer}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  onPress={() => {
                    setModalType('video');
                    setSelectedVideoKey(item.key);
                    setModalVisible(true);
                  }}
                  style={[
                    styles.videoContainer,
                    index === 0 ? { marginLeft: SPACING.space_24 } : {},
                    index === movieVideosData?.length - 1
                      ? { marginRight: SPACING.space_24 }
                      : {},
                  ]}
                >
                  <ImageBackground
                    source={{
                      uri: `https://img.youtube.com/vi/${item.key}/hqdefault.jpg`,
                    }}
                    style={styles.videoThumb}
                  >
                    <View style={styles.playIconContainer}>
                      <CustomIcon name="radio" style={styles.playIcon} />
                    </View>
                  </ImageBackground>
                  <Text style={styles.videoTitle} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text style={styles.videoType}>{item.type}</Text>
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
              contentContainerStyle={styles.castContainer}
              renderItem={({ item, index }) => (
                <SubMovieCard
                  title={item.original_title}
                  imageUrl={baseImagePath('w342', item.poster_path)}
                  shouldMarginatedEnd={true}
                  cardWidth={width / 3}
                  isFirstCard={index === 0}
                  isLastCard={index === similarMoviesList?.length - 1}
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
    marginHorizontal: SPACING.space_36,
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
    width: '60%',
    aspectRatio: 200 / 300,
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
  },
  imageHeaderBar: {
    flexDirection: 'row',
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_20 * 2,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeContainer: {
    display: 'flex',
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
    marginHorizontal: SPACING.space_36,
    marginVertical: SPACING.space_15,
    textAlign: 'center',
  },
  genreContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: SPACING.space_20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  genreBox: {
    borderColor: COLORS.WhiteRGBA50,
    borderWidth: 1,
    paddingVertical: SPACING.space_4,
    paddingHorizontal: SPACING.space_10,
    borderRadius: SPACING.space_24,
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
    marginHorizontal: SPACING.space_36,
    marginVertical: SPACING.space_15,
    textAlign: 'center',
  },
  infoContainer: {
    marginHorizontal: SPACING.space_36,
  },
  rateContainer: {
    flexDirection: 'row',
    gap: SPACING.space_10,
    alignItems: 'center',
  },
  starIcon: {
    fontSize: FONTSIZE.size_20,
    color: COLORS.Yellow,
  },
  descriptionText: {
    fontFamily: FONTFAMILY.poppins_light,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  castContainer: {
    gap: SPACING.space_24,
    paddingBottom: SPACING.space_24,
  },
  buttonBG: {
    alignItems: 'center',
    marginVertical: SPACING.space_36,
  },
  buttonText: {
    borderRadius: SPACING.space_24,
    paddingHorizontal: SPACING.space_24,
    paddingVertical: SPACING.space_15,
    backgroundColor: COLORS.Orange,
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_16,
    color: COLORS.White,
  },
  extraContainer: {
    marginHorizontal: SPACING.space_36,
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
    width: width * 0.6,
    aspectRatio: 16 / 9,
    borderRadius: SPACING.space_15,
    overflow: 'hidden',
    backgroundColor: COLORS.WhiteRGBA15,
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  videoContainer: {
    width: width * 0.5,
    gap: SPACING.space_8,
  },
  videoThumb: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: SPACING.space_15,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIconContainer: {
    backgroundColor: COLORS.Orange,
    padding: SPACING.space_10,
    borderRadius: SPACING.space_24 * 2,
  },
  playIcon: {
    fontSize: FONTSIZE.size_20,
    color: COLORS.White,
  },
  videoTitle: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.White,
  },
  videoType: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA50,
  },
});

export default MovieDetailsScreen;
