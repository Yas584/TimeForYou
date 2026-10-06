import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 32,
  },

  title: {
    fontSize: 21,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 13,
    color: '#7C8583',
    marginBottom: 24,
  },

  emptyContainer: {
    paddingTop: 48,
    alignItems: 'center',
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 5,
  },

  emptyText: {
    fontSize: 13,
    color: '#8A9291',
    textAlign: 'center',
  },

  bookingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4E8E6',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },

  bookingRowPressed: {
    opacity: 0.75,
  },

  bookingInfo: {
    flex: 1,
    paddingRight: 16,
  },

  business: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 3,
  },

  treatment: {
    fontSize: 13,
    color: '#4D5A57',
    marginBottom: 6,
  },

  time: {
    fontSize: 13,
    color: '#7C8583',
  },

  rightSide: {
    alignItems: 'flex-end',
  },

  price: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 8,
  },

  openText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#15776D',
  },
});

export default styles;