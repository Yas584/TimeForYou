import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 3,
  },

  subtitle: {
    fontSize: 12,
    color: '#7C8583',
  },

  categoryScroll: {
    maxHeight: 54,
  },

  categoryRow: {
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 10,
    alignItems: 'center',
  },

  categoryChip: {
    backgroundColor: '#F2F4F3',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 9,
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

  map: {
    flex: 1,
  },
});

export default styles;