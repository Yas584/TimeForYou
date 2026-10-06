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
    paddingBottom: 120,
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
    marginBottom: 28,
    paddingVertical: 4,
  },

  backButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#15776D',
  },

  header: {
    alignItems: 'center',
    marginBottom: 22,
  },

  business: {
    fontSize: 19,
    fontWeight: '600',
    color: '#1D2C29',
    textAlign: 'center',
    marginBottom: 4,
  },

  treatment: {
    fontSize: 14,
    color: '#4D5A57',
    textAlign: 'center',
  },

  timeCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4E8E6',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 18,
  },

  timeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D2C29',
  },

  timeValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#15776D',
    backgroundColor: '#EAF4F2',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },

  formCard: {
    borderWidth: 1,
    borderColor: '#E4E8E6',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
  },

  formTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 14,
  },

  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#E7EAE9',
    borderRadius: 12,
    paddingHorizontal: 13,
    fontSize: 13,
    color: '#1D2C29',
    backgroundColor: '#F9FAF9',
    marginBottom: 10,
  },

  totalCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4E8E6',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },

  totalLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1D2C29',
  },

  totalPrice: {
    fontSize: 16,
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
  },

  confirmButton: {
    backgroundColor: '#15776D',
    borderRadius: 24,
    paddingVertical: 15,
    alignItems: 'center',
  },

  confirmButtonPressed: {
    opacity: 0.85,
  },

  confirmButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default styles;