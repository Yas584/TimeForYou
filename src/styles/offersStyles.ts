import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scroll: {
    flex: 1,
  },

  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 130,
  },

  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  notFoundText: {
    fontSize: 14,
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

  business: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 4,
  },

  treatment: {
    fontSize: 15,
    color: '#4D5A57',
    marginBottom: 10,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 22,
  },

  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#15776D',
  },

  ratingText: {
    fontSize: 12,
    color: '#8A9291',
  },

  detailsCard: {
    backgroundColor: '#F7F8F7',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 24,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },

  detailLabel: {
    fontSize: 13,
    color: '#8A9291',
  },

  detailValue: {
    fontSize: 13,
    color: '#1D2C29',
    textAlign: 'right',
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  oldPrice: {
    fontSize: 12,
    color: '#A0A6A4',
    textDecorationLine: 'line-through',
  },

  price: {
    fontSize: 14,
    fontWeight: '600',
    color: '#15776D',
  },

  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 10,
  },

  description: {
    fontSize: 13,
    lineHeight: 20,
    color: '#4D5A57',
  },

  mapContainer: {
    height: 180,
    borderRadius: 14,
    overflow: 'hidden',
  },

  map: {
    width: '100%',
    height: '100%',
  },

  providerButton: {
    backgroundColor: '#F2F4F3',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 10,
  },

  providerButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D2C29',
  },

  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEF1F0',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bottomPriceLabel: {
    fontSize: 11,
    color: '#8A9291',
    marginBottom: 2,
  },

  bottomPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D2C29',
  },

  bookButton: {
    backgroundColor: '#15776D',
    borderRadius: 22,
    paddingHorizontal: 38,
    paddingVertical: 14,
  },

  bookButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  buttonPressed: {
    opacity: 0.8,
  },
});

export default styles;