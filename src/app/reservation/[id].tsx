// Henter bookingens id fra URL'en og bruges til navigation
import { useLocalSearchParams, useRouter } from 'expo-router';

// React hooks
import { useEffect, useState } from 'react';

// React Native-komponenter
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

// AsyncStorage bruges til at hente og slette bookinger
import AsyncStorage from '@react-native-async-storage/async-storage';

// Styling til reservationssiden
import styles from '../../styles/reservationStyles';

// Beskriver hvordan en booking ser ud
type Booking = {
  id: string;
  offerId: string;
  business: string;
  treatment: string;
  time: string;
  price: string;
  name: string;
  phone: string;
  email: string;
};

export default function ReservationScreen() {
  // Bruges til navigation mellem sider
  const router = useRouter();

  // Henter id'et på den booking brugeren har trykket på
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  // Her gemmes den booking vi finder i AsyncStorage
  const [booking, setBooking] = useState<Booking | null>(null);

  // Henter den valgte booking når siden åbnes
  useEffect(() => {
    const loadBooking = async () => {
      // Henter alle gemte bookinger
      const savedBookings =
        await AsyncStorage.getItem('bookings');

      // Stopper hvis der ikke findes bookinger
      if (!savedBookings) {
        return;
      }

      // Omdanner de gemte bookinger fra tekst til et array
      const bookings: Booking[] =
        JSON.parse(savedBookings);

      // Finder den booking der matcher id'et i URL'en
      const selectedBooking = bookings.find(
        (item) => item.id === id
      );

      // Gemmer den valgte booking
      if (selectedBooking) {
        setBooking(selectedBooking);
      }
    };

    loadBooking();
  }, [id]);

  // Funktion der annullerer bookingen
  const cancelBooking = async () => {
    // Stopper hvis bookingen ikke er hentet
    if (!booking) {
      return;
    }

    // Henter alle gemte bookinger
    const savedBookings =
      await AsyncStorage.getItem('bookings');

    // Stopper hvis der ikke findes bookinger
    if (!savedBookings) {
      return;
    }

    // Omdanner bookingerne til et array
    const bookings: Booking[] =
      JSON.parse(savedBookings);

    // Fjerner den booking der skal annulleres
    const updatedBookings = bookings.filter(
      (item) => item.id !== booking.id
    );

    // Gemmer listen igen uden den annullerede booking
    await AsyncStorage.setItem(
      'bookings',
      JSON.stringify(updatedBookings)
    );

    // Sender brugeren tilbage til Bookinger-fanen
    router.replace('/(tabs)/bookings');
  };

  // Vises mens bookingen bliver hentet
  if (!booking) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Henter booking...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Tilbage-knap */}
      <Pressable
        onPress={() => router.back()}
        style={styles.backButton}
      >
        <Text style={styles.backButtonText}>
          Tilbage
        </Text>
      </Pressable>

      {/* Stor klikbar udbyderprofil øverst */}
      <Pressable
        onPress={() =>
          router.push({
            pathname: '/provider/[id]',
            params: {
              // Bruger tilbudets id til at finde den rigtige udbyder
              id: booking.offerId,
            },
          })
        }
        style={({ pressed }) => [
          styles.providerHero,
          pressed && styles.buttonPressed,
        ]}
      >
        {/* Rund profilcirkel med første bogstav i udbyderens navn */}
        <View style={styles.providerAvatarLarge}>
          <Text style={styles.providerAvatarLargeText}>
            {booking.business.charAt(0)}
          </Text>
        </View>

        {/* Udbyderens navn */}
        <Text style={styles.providerHeroName}>
          {booking.business}
        </Text>

        {/* Fortæller brugeren at profilen kan åbnes */}
        <Text style={styles.providerHeroHint}>
          Se udbyderprofil
        </Text>
      </Pressable>

      {/* Viser at bookingen er aktiv og bekræftet */}
      <View style={styles.statusBox}>
        <Text style={styles.statusText}>
          Bekræftet
        </Text>

        <Text style={styles.statusSubtext}>
          Din tid er reserveret
        </Text>
      </View>

      {/* Behandlingen brugeren har booket */}
      <View style={styles.header}>
        <Text style={styles.treatment}>
          {booking.treatment}
        </Text>
      </View>

      {/* Bookingens vigtigste information */}
      <View style={styles.detailsCard}>
        {/* Tidspunkt */}
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>
            Dato og tid
          </Text>

          <Text style={styles.detailValue}>
            {booking.time}
          </Text>
        </View>

        {/* Pris */}
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>
            Pris
          </Text>

          <Text style={styles.detailValue}>
            {booking.price}
          </Text>
        </View>

        {/* Adresse - vi gør denne dynamisk senere */}
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>
            Adresse
          </Text>

          <Text style={styles.detailValue}>
            Vesterbrogade 12
          </Text>
        </View>
      </View>

      {/* Brugerens egne oplysninger */}
      <View style={styles.userSection}>
        <Text style={styles.sectionTitle}>
          Dine oplysninger
        </Text>

        <Text style={styles.userInfo}>
          {booking.name}
        </Text>

        <Text style={styles.userInfo}>
          {booking.phone}
        </Text>

        <Text style={styles.userInfo}>
          {booking.email}
        </Text>
      </View>

      {/* Knap til at annullere bookingen */}
      <Pressable
        onPress={() =>
          Alert.alert(
            'Annuller booking',
            'Er du sikker på, at du vil annullere din booking?',
            [
              {
                // Lukker boksen uden at gøre noget
                text: 'Nej',
                style: 'cancel',
              },
              {
                // Annullerer bookingen
                text: 'Ja, annuller',
                style: 'destructive',
                onPress: cancelBooking,
              },
            ]
          )
        }
        style={({ pressed }) => [
          styles.cancelButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.cancelButtonText}>
          Annuller booking
        </Text>
      </Pressable>
    </ScrollView>
  );
}