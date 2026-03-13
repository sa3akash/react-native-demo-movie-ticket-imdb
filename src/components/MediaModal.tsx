import React, {useState} from 'react';
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
  FlatList,
  Image,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import CustomIcon from './CustomIcon';
import {COLORS, FONTSIZE, SPACING} from '../themes/theme';
import YoutubePlayer from 'react-native-youtube-iframe';
import {baseImagePath} from '../api/apiCall';

const {width, height} = Dimensions.get('window');

interface MediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'image' | 'video';
  images?: any[];
  initialIndex?: number;
  videoKey?: string;
}

const MediaModal = ({
  isOpen,
  onClose,
  type,
  images = [],
  initialIndex = 0,
  videoKey,
}: MediaModalProps) => {
  const [loading, setLoading] = useState(true);

  const renderImageItem = ({item}: any) => (
    <View style={styles.imageItemContainer}>
      <Image
        source={{uri: baseImagePath('w780', item.file_path)}}
        style={styles.fullImage}
        resizeMode="contain"
      />
    </View>
  );

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isOpen}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <CustomIcon name="close" style={styles.closeIcon} />
        </TouchableOpacity>

        {type === 'image' ? (
          <FlatList
            data={images}
            renderItem={renderImageItem}
            keyExtractor={(_, index) => index.toString()}
            horizontal
            pagingEnabled
            initialScrollIndex={initialIndex}
            getItemLayout={(_, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
            showsHorizontalScrollIndicator={false}
          />
        ) : (
          <View style={styles.videoPlayerContainer}>
            {loading && (
              <ActivityIndicator
                size="large"
                color={COLORS.Orange}
                style={styles.loader}
              />
            )}
            <YoutubePlayer
              height={width * (9 / 16)}
              play={true}
              videoId={videoKey}
              onReady={() => setLoading(false)}
            />
          </View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: SPACING.space_20 * 3,
    right: SPACING.space_36,
    zIndex: 10,
    backgroundColor: COLORS.Orange,
    padding: SPACING.space_10,
    borderRadius: SPACING.space_24,
  },
  closeIcon: {
    fontSize: FONTSIZE.size_24,
    color: COLORS.White,
  },
  imageItemContainer: {
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: width,
    height: height * 0.8,
  },
  videoPlayerContainer: {
    width: width,
    aspectRatio: 16 / 9,
    justifyContent: 'center',
  },
  loader: {
    position: 'absolute',
    alignSelf: 'center',
  },
});

export default MediaModal;
