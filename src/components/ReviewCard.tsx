import React, {useState} from 'react';
import {Text, View, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {COLORS, FONTFAMILY, FONTSIZE, SPACING} from '../themes/theme';
import CustomIcon from './CustomIcon';

interface ReviewCardProps {
  author: string;
  avatarPath: string | null;
  rating: number | null;
  content: string;
  createdAt: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  author,
  avatarPath,
  rating,
  content,
  createdAt,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={
            avatarPath
              ? {uri: `https://image.tmdb.org/t/p/w185${avatarPath}`}
              : require('../assets/image/avatar.png') // Fallback if exists or just a View
          }
          style={styles.avatar}
        />
        <View style={styles.headerText}>
          <Text style={styles.author}>{author}</Text>
          <View style={styles.metaRow}>
            {rating && (
              <View style={styles.ratingRow}>
                <CustomIcon name="star" style={styles.starIcon} />
                <Text style={styles.rating}>{rating}</Text>
              </View>
            )}
            <Text style={styles.date}>
              {new Date(createdAt).toLocaleDateString()}
            </Text>
          </View>
        </View>
      </View>

      <Text
        style={styles.content}
        numberOfLines={isExpanded ? undefined : 4}
        ellipsizeMode="tail">
        {content}
      </Text>

      {content.length > 200 && (
        <TouchableOpacity
          onPress={() => setIsExpanded(!isExpanded)}
          style={styles.readMoreBtn}>
          <Text style={styles.readMoreText}>
            {isExpanded ? 'Show Less' : 'Read More'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.Grey,
    padding: SPACING.space_15,
    borderRadius: SPACING.space_15,
    marginVertical: SPACING.space_10,
    width: 300, // Fixed width for horizontal list
    marginRight: SPACING.space_15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.space_10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.WhiteRGBA15,
  },
  headerText: {
    marginLeft: SPACING.space_12,
    flex: 1,
  },
  author: {
    fontFamily: FONTFAMILY.poppins_semibold,
    fontSize: FONTSIZE.size_14,
    color: COLORS.White,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.space_8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  starIcon: {
    fontSize: FONTSIZE.size_12,
    color: COLORS.Yellow,
  },
  rating: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
  },
  date: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_10,
    color: COLORS.WhiteRGBA32,
  },
  content: {
    fontFamily: FONTFAMILY.poppins_regular,
    fontSize: FONTSIZE.size_12,
    color: COLORS.WhiteRGBA75,
    lineHeight: 18,
  },
  readMoreBtn: {
    marginTop: SPACING.space_8,
  },
  readMoreText: {
    fontFamily: FONTFAMILY.poppins_medium,
    fontSize: FONTSIZE.size_12,
    color: COLORS.Orange,
  },
});

export default ReviewCard;
