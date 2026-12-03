import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9F8',
  },

  scroll: {
    flex: 1,
  },

  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 120,
  },

  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7F9F8',
  },

  notFoundText: {
    fontSize: 14,
    color: '#7C8583',
  },

  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },

  backButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#15776D',
  },

  treatment: {
    fontSize: 25,
    fontWeight: '700',
    color: '#1D2C29',
    marginBottom: 18,
  },

  providerCard: {
    backgroundColor: '#EEF6F4',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  providerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#E4F1EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  providerAvatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#15776D',
  },

  providerInfo: {
    flex: 1,
  },

  providerLabel: {
    fontSize: 10,
    color: '#8A9291',
    marginBottom: 2,
  },

  business: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1D2C29',
    marginBottom: 3,
  },

  providerRating: {
    fontSize: 11,
    color: '#15776D',
    fontWeight: '600',
  },

  providerArrow: {
    fontSize: 28,
    color: '#A0A6A4',
  },

  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    flexDirection: 'row',
    paddingVertical: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E7ECEA',
  },

  detailBlock: {
    flex: 1,
    alignItems: 'center',
  },

  divider: {
    width: 1,
    backgroundColor: '#E7ECEA',
  },

  detailLabel: {
    fontSize: 11,
    color: '#8A9291',
    marginBottom: 5,
  },

  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D2C29',
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  oldPrice: {
    fontSize: 11,
    color: '#A0A6A4',
    textDecorationLine: 'line-through',
  },

  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#15776D',
  },

  addressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 26,
    borderWidth: 1,
    borderColor: '#E7ECEA',
  },

  addressLabel: {
    fontSize: 11,
    color: '#8A9291',
    marginBottom: 4,
  },

  address: {
    fontSize: 13,
    color: '#1D2C29',
  },

  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1D2C29',
    marginBottom: 8,
  },

  description: {
    fontSize: 13,
    lineHeight: 20,
    color: '#4D5A57',
  },

  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E7ECEA',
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
    fontSize: 19,
    fontWeight: '700',
    color: '#1D2C29',
  },

  bookButton: {
    backgroundColor: '#15776D',
    borderRadius: 24,
    paddingHorizontal: 42,
    paddingVertical: 14,
  },

  bookButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  buttonPressed: {
    opacity: 0.8,
  },
});

export default styles;