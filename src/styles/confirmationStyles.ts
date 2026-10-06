import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },

  content: {
    paddingHorizontal: 24,
    alignItems: 'center',
  },

  iconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#EAF4F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  iconText: {
    fontSize: 24,
    color: '#15776D',
    fontWeight: '600',
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D2C29',
    marginBottom: 6,
  },

  text: {
    fontSize: 13,
    color: '#7C8583',
    marginBottom: 18,
  },

  infoBox: {
    width: '100%',
    backgroundColor: '#F7F9F8',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 22,
  },

  infoText: {
    fontSize: 12,
    color: '#4D5A57',
    textAlign: 'center',
  },

  button: {
    width: '100%',
    backgroundColor: '#15776D',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },

  buttonPressed: {
    opacity: 0.85,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  emailText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D2C29',
    textAlign: 'center',
    marginTop: 4,
  },
});

export default styles;