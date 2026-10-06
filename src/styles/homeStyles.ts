import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  contentContainer: {
    paddingTop: 24,
    paddingBottom: 34,
  },

  locationBlock: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },

  locationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E2C2A',
    marginBottom: 2,
  },

  locationText: {
    fontSize: 12,
    color: '#8A9291',
  },

  categoryRow: {
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 24,
  },

  categoryChip: {
    backgroundColor: '#F2F4F3',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },

  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#263330',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D2C29',
    paddingHorizontal: 20,
    marginBottom: 12,
  },

  horizontalList: {
    paddingHorizontal: 20,
    gap: 12,
    paddingBottom: 26,
  },

  offerCard: {
    width: 350,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EBEFED',

    shadowColor: '#000',
    shadowOpacity: 0.035,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },

    elevation: 1,
  },

  cardPressed: {
    opacity: 0.86,
  },

  offerImage: {
    width: '100%',
    height: 130,
  },

  offerContent: {
    paddingHorizontal: 12,
    paddingTop: 7,
    paddingBottom: 6,
  },

  business: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D2C29',
    marginBottom: 1,
  },
  
  treatment: {
    fontSize: 12,
    color: '#4D5A57',
    marginBottom: 2,
  },
  
  time: {
    fontSize: 11,
    color: '#7C8583',
    marginBottom: 5,
  },
  
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: '#EEF1F0',
    paddingTop: 5,
  },

  oldPrice: {
    fontSize: 12,
    color: '#A0A6A4',
    textDecorationLine: 'line-through',
  },

  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#15776D',
  },
});

export default styles;