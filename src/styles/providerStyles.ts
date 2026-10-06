import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },

  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  notFoundText: {
    fontSize: 13,
    color: '#7C8583',
  },

  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    paddingVertical: 4,
  },

  backButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#15776D',
  },

  profileSection: {
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#EAF4F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 11,
  },

  avatarText: {
    fontSize: 26,
    fontWeight: '600',
    color: '#15776D',
  },

  business: {
    fontSize: 19,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 3,
  },

  category: {
    fontSize: 12,
    color: '#7C8583',
    marginBottom: 8,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: '#15776D',
  },

  ratingText: {
    fontSize: 11,
    color: '#8A9291',
  },

  description: {
    fontSize: 12,
    lineHeight: 18,
    color: '#4D5A57',
    textAlign: 'center',
    paddingHorizontal: 12,
    marginBottom: 26,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 11,
    marginTop: 4,
  },

  mapContainer: {
    height: 160,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 8,
  },

  map: {
    width: '100%',
    height: '100%',
  },

  address: {
    fontSize: 11,
    color: '#7C8583',
    marginBottom: 26,
  },

  reviewCard: {
    backgroundColor: '#F7F8F7',
    borderRadius: 13,
    padding: 14,
    marginBottom: 10,
  },

  reviewStars: {
    fontSize: 11,
    color: '#15776D',
    marginBottom: 7,
  },

  reviewText: {
    fontSize: 12,
    lineHeight: 17,
    color: '#4D5A57',
    marginBottom: 8,
  },

  reviewAuthor: {
    fontSize: 10,
    color: '#8A9291',
  },

  offerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F7F8F7',
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 10,
  },

  offerCardPressed: {
    opacity: 0.75,
  },

  offerTreatment: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 4,
  },

  offerTime: {
    fontSize: 11,
    color: '#7C8583',
  },

  offerPrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#15776D',
  },
});

export default styles;