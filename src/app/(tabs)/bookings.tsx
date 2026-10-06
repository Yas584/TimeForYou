// React hooks
import { useCallback, useState } from 'react';

// React Native-komponenter
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

// Bruges til navigation og til at hente bookinger igen,
// hver gang brugeren åbner Bookinger-fanen
import {
  useFocusEffect,
  useRouter,
} from 'expo-router';

// Lokal lagring
import AsyncStorage from '@react-native-async-storage/async-storage';

// Styling til Bookinger-fanen
import styles from '../../styles/myBookingsStyles';

// Beskriver hvordan en gemt booking ser ud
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

export default function BookingsScreen() {
  // Bruges til at navigere til den enkelte booking
  const router = useRouter();

  // Indeholder brugerens gemte bookinger
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Henter bookinger hver gang fanen åbnes
  useFocusEffect(
    useCallback(() => {
      const loadBookings = async () => {
        // Henter gemte bookinger fra AsyncStorage
        const savedBookings =
          await AsyncStorage.getItem('bookings');

        // Hvis der findes bookinger, omdannes de til et array
        if (savedBookings) {
          setBookings(JSON.parse(savedBookings));
        } else {
          setBookings([]);
        }
      };

      loadBookings();
    }, [])
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Overskrift */}
      <Text style={styles.title}>
        Dine bookinger
      </Text>

      {/* Lille undertitel */}
      <Text style={styles.subtitle}>
        Her kan du se og administrere dine kommende tider.
      </Text>

      {/* Vises hvis brugeren ikke har nogen bookinger */}
      {bookings.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>
            Ingen bookinger endnu
          </Text>

          <Text style={styles.emptyText}>
            Når du booker en tid, vil den blive vist her.
          </Text>
        </View>
      ) : (
        // Viser alle gemte bookinger
        bookings.map((booking) => (
          <Pressable
            key={booking.id}

            // Åbner detaljesiden for den valgte booking
            onPress={() =>
              router.push({
                pathname: '/reservation/[id]',
                params: {
                  id: booking.id,
                },
              })
            }

            style={({ pressed }) => [
              styles.bookingRow,
              pressed && styles.bookingRowPressed,
            ]}
          >
            {/* Venstre side */}
            <View style={styles.bookingInfo}>
              <Text style={styles.business}>
                {booking.business}
              </Text>

              <Text style={styles.treatment}>
                {booking.treatment}
              </Text>

              <Text style={styles.time}>
                {booking.time}
              </Text>
            </View>

            {/* Højre side */}
            <View style={styles.rightSide}>
              <Text style={styles.price}>
                {booking.price}
              </Text>

              <Text style={styles.openText}>
                Se booking
              </Text>
            </View>
          </Pressable>
        ))
      )}
    </ScrollView>
  );
}