import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 36,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  loadingText: {
    fontSize: 13,
    color: '#7C8583',
  },

  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 18,
    paddingVertical: 4,
  },

  backButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#15776D',
  },

  providerHero: {
    alignItems: 'center',
    marginBottom: 24,
  },

  providerAvatarLarge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#EAF4F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  providerAvatarLargeText: {
    fontSize: 25,
    fontWeight: '600',
    color: '#15776D',
  },

  providerHeroName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 3,
  },

  providerHeroHint: {
    fontSize: 11,
    color: '#8A9291',
  },

  statusBox: {
    backgroundColor: '#EAF4F2',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 18,
  },

  statusText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#15776D',
    marginBottom: 3,
  },

  statusSubtext: {
    fontSize: 11,
    color: '#5F7974',
  },

  header: {
    marginBottom: 12,
  },

  treatment: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D2C29',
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
    paddingVertical: 11,
  },

  detailLabel: {
    fontSize: 12,
    color: '#8A9291',
  },

  detailValue: {
    fontSize: 12,
    color: '#1D2C29',
  },

  userSection: {
    marginBottom: 22,
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 10,
  },

  userInfo: {
    fontSize: 12,
    color: '#5D6967',
    marginBottom: 5,
  },

  cancelButton: {
    backgroundColor: '#FDF3F3',
    borderWidth: 1,
    borderColor: '#F0D4D4',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },

  cancelButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B14F4F',
  },

  buttonPressed: {
    opacity: 0.7,
  },
});

export default styles;