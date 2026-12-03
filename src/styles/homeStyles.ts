import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9F8',
  },

  contentContainer: {
    paddingTop: 24,
    paddingBottom: 40,
  },

  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 14,
    color: '#1D2C29',
    borderWidth: 1,
    borderColor: '#E7ECEA',
  },

  categoryRow: {
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 24,
  },

  categoryChip: {
    backgroundColor: '#F2F4F3',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  activeCategoryChip: {
    backgroundColor: '#15776D',
  },

  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#263330',
  },

  activeCategoryText: {
    color: '#FFFFFF',
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 26,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1D2C29',
    marginBottom: 12,
  },

  offerCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E7ECEA',
    marginBottom: 12,
    overflow: 'hidden',
  },

  cardPressed: {
    opacity: 0.85,
  },

  offerImage: {
    width: 105,
    height: 115,
  },

  offerContent: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  business: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D2C29',
    marginBottom: 2,
  },

  treatment: {
    fontSize: 12,
    color: '#4D5A57',
    marginBottom: 6,
  },

  rating: {
    fontSize: 11,
    fontWeight: '600',
    color: '#15776D',
    marginBottom: 5,
  },

  time: {
    fontSize: 11,
    color: '#7C8583',
    marginBottom: 8,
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
    fontSize: 14,
    fontWeight: '700',
    color: '#15776D',
  },

  noResults: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 14,
    color: '#8A9291',
  },
});

export default styles;