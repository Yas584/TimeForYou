// Bruges til at hente emailen fra checkout-siden
// og til at navigere videre i appen
import {
    useLocalSearchParams,
    useRouter,
  } from 'expo-router';
  
  // React Native-komponenter
  import {
    Pressable,
    Text,
    View,
  } from 'react-native';
  
  // Styling til bekræftelsessiden
  import styles from '../styles/confirmationStyles';
  
  export default function ConfirmationScreen() {
    // Bruges til navigation
    const router = useRouter();
  
    // Henter emailen som blev sendt med fra checkout-siden
    const { email } = useLocalSearchParams<{
      email?: string;
    }>();
  
    return (
      <View style={styles.container}>
        {/* Samler indholdet på siden */}
        <View style={styles.content}>
  
          {/* Checkmark */}
          <View style={styles.iconCircle}>
            <Text style={styles.iconText}>
              ✓
            </Text>
          </View>
  
          {/* Overskrift */}
          <Text style={styles.title}>
            Booking bekræftet
          </Text>
  
          {/* Kort besked */}
          <Text style={styles.text}>
            Din tid er nu gemt.
          </Text>
  
          {/* Viser brugerens email */}
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              Bekræftelsen sendes til
            </Text>
  
            <Text style={styles.emailText}>
              {email}
            </Text>
          </View>
  
          {/* Går til Bookinger-fanen */}
          <Pressable
            onPress={() => router.push('/(tabs)/bookings')}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>
              Se mine bookinger
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }