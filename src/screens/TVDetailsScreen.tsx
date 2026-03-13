import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import {
  getTVCastDetailsList,
  getTVDetailsList,
  getTVImagesList,
  getTVVideosList,
  getSimilarTVList,
  getTVSeasonDetailsList,
  getTVReviews,
  getTVRecommendations,
  getTVWatchProvidersList,
  getTVExternalIds,
  getTVContentRatings,
} from '../api/data';
import ReviewCard from '../components/ReviewCard';
import WatchProviderList from '../components/WatchProviderList';
import ExternalLinks from '../components/ExternalLinks';
import { baseImagePath } from '../api/apiCall';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../themes/theme';
import AppHeader from '../components/AppHeader';
import LinearGradient from 'react-native-linear-gradient';
import CustomIcon from '../components/CustomIcon';
import CategoryHeader from '../components/CategoryHeader';
import CastCard from '../components/CastCard';
import SubMovieCard from '../components/SubMovieCard';
import MediaModal from '../components/MediaModal';

const { width } = Dimensions.get('window');

const TVDetailsScreen = ({ navigation, route }: any) => {
  const { tvId } = route.params;
  const [tvData, setTVData] = useState<any>(undefined);
  const [tvCastData, setTVCastData] = useState<any>(undefined);
  const [similarTVList, setSimilarTVList] = useState<any>(undefined);
  const [tvImagesData, setTVImagesData] = useState<any>(undefined);
  const [tvVideosData, setTVVideosData] = useState<any>(undefined);
  const [recommendationsList, setRecommendationsList] = useState<any>(undefined);
  const [tvReviewsData, setTVReviewsData] = useState<any>(undefined);
  const [watchProviders, setWatchProviders] = useState<any>(undefined);
  const [externalIds, setExternalIds] = useState<any>(undefined);
  const [contentRatings, setContentRatings] = useState<any>(undefined);

  const [selectedSeason, setSelectedSeason] = useState<number>(1);
  const [seasonDetails, setSeasonDetails] = useState<any>(undefined);
  const [loadingSeason, setLoadingSeason] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<'image' | 'video'>('image');
  const [initialImageIndex, setInitialImageIndex] = useState(0);
  const [selectedVideoKey, setSelectedVideoKey] = useState('');

  const fetchSeasonDetails = React.useCallback(
    async (seasonNum: number) => {
      setLoadingSeason(true);
      try {
        const details = await getTVSeasonDetailsList(tvId, seasonNum);
        setSeasonDetails(details);
        setSelectedSeason(seasonNum);
      } catch (error) {
        console.error('Error fetching season details', error);
      } finally {
        setLoadingSeason(false);
      }
    },
    [tvId],
  );

  useEffect(() => {
    (async () => {
      const [details, cast, images, videos, similar, recommendations, reviews, providers, externals, ratings] = await Promise.all([
        getTVDetailsList(tvId),
        getTVCastDetailsList(tvId),
        getTVImagesList(tvId),
        getTVVideosList(tvId),
        getSimilarTVList(tvId),
        getTVRecommendations(tvId),
        getTVReviews(tvId),
        getTVWatchProvidersList(tvId),
        getTVExternalIds(tvId),
        getTVContentRatings(tvId),
      ]);

      setTVData(details);
      setTVCastData(cast.cast);
      setTVImagesData(images.backdrops);
      setTVVideosData(videos.results);
      setSimilarTVList(similar.results);
      setRecommendationsList(recommendations.results);
      setTVReviewsData(reviews.results);
      setWatchProviders(providers.results?.US || providers.results?.IN || Object.values(providers.results || {})[0]);
      setExternalIds(externals);
      setContentRatings(ratings.results);

      // Default fetch first season
      if (details.seasons && details.seasons.length > 0) {
        fetchSeasonDetails(details.seasons[0].season_number);
      }
    })();
  }, [tvId, fetchSeasonDetails]);

  if (tvData === undefined) {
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

      <View>
        <ImageBackground
          source={{ uri: baseImagePath('w780', tvData?.backdrop_path) }}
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
          source={{ uri: baseImagePath('w342', tvData?.poster_path) }}
          style={styles.cardImage}
        />
      </View>

      <View style={styles.timeContainer}>
        <CustomIcon name="clock" style={styles.clockIcon} />
        <Text style={styles.runtimeText}>
          {tvData?.number_of_seasons} Seasons
        </Text>
        <Text style={styles.runtimeText}>
          &nbsp;•&nbsp;{tvData?.number_of_episodes} Episodes
        </Text>
      </View>

      <View>
        <Text style={styles.title}>{tvData?.original_name}</Text>
        <View style={styles.genreContainer}>
          {tvData?.genres.map((item: any) => (
            <View key={item.id} style={styles.genreBox}>
              <Text style={styles.genreText}>{item.name}</Text>
            </View>
          ))}
        </View>
        {tvData?.tagline && (
          <Text style={styles.tagline}>{tvData?.tagline}</Text>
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
            {tvData?.vote_average.toFixed(1)} ({tvData?.vote_count})
          </Text>
          <Text style={styles.runtimeText}>
            &nbsp;/&nbsp;{tvData?.first_air_date.substring(0, 4)}
          </Text>
          {contentRatings?.length > 0 && (
            <View style={[styles.genreBox, {backgroundColor: COLORS.Grey, marginLeft: SPACING.space_8}]}>
              <Text style={styles.genreText}>{contentRatings.find((r: any) => r.iso_3166_1 === 'US')?.rating || contentRatings[0].rating}</Text>
            </View>
          )}
        </View>
        <Text style={styles.descriptionText}>{tvData?.overview}</Text>
        <WatchProviderList providers={watchProviders || {}} />
      </View>

      <CategoryHeader title="Seasons" />
      <FlatList
        horizontal
        data={tvData?.seasons}
        keyExtractor={(item: any) => item.id.toString()}
        contentContainerStyle={styles.containerGap36}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => fetchSeasonDetails(item.season_number)}
            style={[
              styles.seasonBtn,
              selectedSeason === item.season_number ? styles.activeSeason : {},
            ]}
          >
            <Text
              style={[
                styles.seasonText,
                selectedSeason === item.season_number
                  ? styles.activeSeasonText
                  : {},
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />

      <CategoryHeader
        title={`Episodes (${seasonDetails?.episodes?.length || 0})`}
      />
      {loadingSeason ? (
        <ActivityIndicator size="small" color={COLORS.Orange} />
      ) : (
        <FlatList
          data={seasonDetails?.episodes}
          keyExtractor={(item: any) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.containerGap36}
          renderItem={({ item }) => (
            <View style={styles.episodeCard}>
              <Image
                source={{ uri: baseImagePath('w342', item.still_path) }}
                style={styles.episodeImage}
              />
              <View style={styles.episodeInfo}>
                <Text style={styles.episodeNum}>E{item.episode_number}</Text>
                <Text numberOfLines={1} style={styles.episodeTitle}>
                  {item.name}
                </Text>
              </View>
            </View>
          )}
        />
      )}

      <CategoryHeader title="Cast" />
      <FlatList
        data={tvCastData}
        keyExtractor={(item: any) => item.id}
        horizontal
        contentContainerStyle={styles.containerGap24}
        renderItem={({ item, index }) => (
          <CastCard
            shouldMarginatedAround={true}
            cardWidth={80}
            isFirstCard={index === 0}
            isLastCard={index === tvCastData.length - 1}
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

      {tvReviewsData?.length > 0 && (
        <View>
          <CategoryHeader title="Reviews" />
          <FlatList
            data={tvReviewsData}
            keyExtractor={(item: any) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.containerGap24}
            renderItem={({item, index}) => (
              <View style={index === 0 ? {marginLeft: SPACING.space_24} : {}}>
                <ReviewCard
                  author={item.author}
                  avatarPath={item.author_details?.avatar_path}
                  rating={item.author_details?.rating}
                  content={item.content}
                  createdAt={item.created_at}
                />
              </View>
            )}
          />
        </View>
      )}

      <CategoryHeader title="Videos & Trailers" />
      <FlatList
        data={tvVideosData}
        keyExtractor={(item: any) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.containerGap36}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setSelectedVideoKey(item.key);
              setModalType('video');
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
              <CustomIcon name="play" style={styles.playIcon} />
            </View>
          </TouchableOpacity>
        )}
      />

      <CategoryHeader title="Gallery" />
      <FlatList
        data={tvImagesData}
        keyExtractor={(item: any, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.containerGap36}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => {
              setInitialImageIndex(index);
              setModalType('image');
              setModalVisible(true);
            }}
          >
            <Image
              source={{ uri: baseImagePath('w342', item.file_path) }}
              style={styles.galleryImage}
            />
          </TouchableOpacity>
        )}
      />

      {similarTVList?.length > 0 ? (
        <View>
          <CategoryHeader title="Similar Shows" />
          <FlatList
            horizontal
            data={similarTVList}
            keyExtractor={(item: any) => item.id}
            contentContainerStyle={styles.containerGap36}
            renderItem={({ item, index }) => (
              <SubMovieCard
                title={item.original_name}
                imageUrl={baseImagePath('w342', item.poster_path)}
                shouldMarginatedEnd={true}
                cardWidth={width / 3}
                isFirstCard={index === 0}
                isLastCard={index === similarTVList.length - 1}
                handlePress={() => {
                  navigation.push('TVDetails', {
                    tvId: item.id,
                    tvTitle: item.original_name,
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
            horizontal
            data={recommendationsList}
            keyExtractor={(item: any) => item.id}
            contentContainerStyle={styles.containerGap36}
            renderItem={({ item, index }) => (
              <SubMovieCard
                title={item.original_name}
                imageUrl={baseImagePath('w342', item.poster_path)}
                shouldMarginatedEnd={true}
                cardWidth={width / 3}
                isFirstCard={index === 0}
                isLastCard={index === recommendationsList.length - 1}
                handlePress={() => {
                  navigation.push('TVDetails', {
                    tvId: item.id,
                    tvTitle: item.original_name,
                  });
                }}
              />
            )}
          />
        </View>
      ) : null}

      <MediaModal
        isOpen={modalVisible}
        onClose={() => setModalVisible(false)}
        type={modalType}
        images={tvImagesData}
        initialIndex={initialImageIndex}
        videoKey={selectedVideoKey}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.Black },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  appHeaderContainer: {
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_20 * 2,
  },
  imageBG: { width: '100%', aspectRatio: 3072 / 1727 },
  linearGradient: { height: '100%' },
  cardImage: {
    width: width * 0.4,
    aspectRatio: 200 / 300,
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
    borderRadius: SPACING.space_20,
  },
  imageHeaderBar: { height: width * 0.2 },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.space_15,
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
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  genreBox: {
    paddingVertical: SPACING.space_4,
    paddingHorizontal: SPACING.space_10,
    borderWidth: 1,
    borderColor: COLORS.WhiteRGBA15,
    borderRadius: SPACING.space_20,
    margin: SPACING.space_4,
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
    color: COLORS.WhiteRGBA32,
    textAlign: 'center',
    fontStyle: 'italic',
    marginVertical: SPACING.space_10,
  },
  infoContainer: {
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_20,
  },
  rateContainer: { flexDirection: 'row', alignItems: 'center' },
  starIcon: {
    fontSize: FONTSIZE.size_20,
    color: COLORS.Yellow,
    marginRight: SPACING.space_8,
  },
  descriptionText: {
    fontFamily: FONTFAMILY.poppins_light,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
    marginTop: SPACING.space_10,
  },
  containerGap36: {
    gap: SPACING.space_36,
    paddingHorizontal: SPACING.space_36,
  },
  containerGap24: {
    gap: SPACING.space_24,
    paddingHorizontal: SPACING.space_36,
  },
  seasonBtn: {
    paddingVertical: SPACING.space_8,
    paddingHorizontal: SPACING.space_16,
    borderRadius: SPACING.space_10,
    backgroundColor: COLORS.Grey,
  },
  activeSeason: { backgroundColor: COLORS.Orange },
  seasonText: {
    color: COLORS.WhiteRGBA32,
    fontFamily: FONTFAMILY.poppins_medium,
  },
  activeSeasonText: { color: COLORS.White },
  episodeCard: {
    width: width * 0.6,
    backgroundColor: COLORS.Grey,
    borderRadius: SPACING.space_15,
    overflow: 'hidden',
  },
  episodeImage: { width: '100%', aspectRatio: 16 / 9 },
  episodeInfo: {
    padding: SPACING.space_12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  episodeNum: {
    color: COLORS.Orange,
    fontFamily: FONTFAMILY.poppins_bold,
    marginRight: SPACING.space_8,
  },
  episodeTitle: {
    color: COLORS.White,
    flex: 1,
    fontFamily: FONTFAMILY.poppins_medium,
  },
  videoCard: {
    width: 180,
    aspectRatio: 16 / 9,
    borderRadius: SPACING.space_10,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoThumbnail: { width: '100%', height: '100%', position: 'absolute' },
  playIcon: { fontSize: FONTSIZE.size_30, color: COLORS.White },
  galleryImage: {
    width: 150,
    aspectRatio: 16 / 9,
    borderRadius: SPACING.space_10,
  },
});

export default TVDetailsScreen;
