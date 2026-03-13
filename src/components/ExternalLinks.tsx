/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {Text, View, StyleSheet, TouchableOpacity, Linking} from 'react-native';
import {FONTFAMILY, FONTSIZE, SPACING} from '../themes/theme';

interface ExternalLinksProps {
  imdbId?: string;
  facebookId?: string;
  instagramId?: string;
  twitterId?: string;
}

const ExternalLinks: React.FC<ExternalLinksProps> = ({
  imdbId,
  facebookId,
  instagramId,
  twitterId,
}) => {
  if (!imdbId && !facebookId && !instagramId && !twitterId) return null;

  const openLink = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
  };

  return (
    <View style={styles.container}>
      {imdbId && (
        <TouchableOpacity
          onPress={() => openLink(`https://www.imdb.com/title/${imdbId}`)}
          style={[styles.linkBadge, {backgroundColor: '#F5C518'}]}>
          <Text style={styles.linkText}>IMDb</Text>
        </TouchableOpacity>
      )}
      {facebookId && (
        <TouchableOpacity
          onPress={() => openLink(`https://www.facebook.com/${facebookId}`)}
          style={[styles.linkBadge, {backgroundColor: '#1877F2'}]}>
          <Text style={styles.linkText}>FB</Text>
        </TouchableOpacity>
      )}
      {instagramId && (
        <TouchableOpacity
          onPress={() => openLink(`https://www.instagram.com/${instagramId}`)}
          style={[styles.linkBadge, {backgroundColor: '#E4405F'}]}>
          <Text style={styles.linkText}>IG</Text>
        </TouchableOpacity>
      )}
      {twitterId && (
        <TouchableOpacity
          onPress={() => openLink(`https://www.twitter.com/${twitterId}`)}
          style={[styles.linkBadge, {backgroundColor: '#1DA1F2'}]}>
          <Text style={styles.linkText}>TW</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: SPACING.space_10,
    marginHorizontal: SPACING.space_36,
    marginVertical: SPACING.space_15,
    justifyContent: 'center',
  },
  linkBadge: {
    paddingHorizontal: SPACING.space_12,
    paddingVertical: SPACING.space_4,
    borderRadius: SPACING.space_8,
    minWidth: 40,
    alignItems: 'center',
  },
  linkText: {
    fontFamily: FONTFAMILY.poppins_bold,
    fontSize: FONTSIZE.size_10,
    color: '#000',
  },
});

export default ExternalLinks;
