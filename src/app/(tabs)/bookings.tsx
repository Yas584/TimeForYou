//siden man ser alle sine bookinger og kan navigere til detaljerne for hver booking

//importerer nødvendige hooks fra React
import { useCallback, useState } from 'react';

//importerer komponenter fra React Native
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

//importerer hooks fra Expo Router til navigation og fokus-effekter
import {
  useFocusEffect,
  useRouter,
} from 'expo-router';

//importerer AsyncStorage til at hente og gemme bookinger i appen i en database
import AsyncStorage from '@react-native-async-storage/async-storage';


import styles from '../../styles/myBookingsStyles';

//bestemmer hvordan en booking skal se ud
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
//bruges til navigation mellem sider
  const router = useRouter();

  //her gemmes alle bookinger som findes i AsyncStorage
  const [bookings, setBookings] = useState<Booking[]>([]);

  //henter alle bookinger fra AsyncStorage når siden åbnes eller får fokus
  useFocusEffect(
    useCallback(() => {
      const loadBookings = async () => {
        const savedBookings =
          await AsyncStorage.getItem('bookings');

        //hvis der findes bookinger, omdannes de fra tekst til et array og gemmes i state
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
    //ScrollView bruges til at gøre indholdet scrollbart
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Dine bookinger
      </Text>
      <Text style={styles.subtitle}>
        Her kan du se og administrere dine kommende tider.
      </Text>

      {/*vises hvis brugeren ikke har nogen bookinger */}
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
        // hvis der findes bookinger, vises de i en liste
        bookings.map((booking) => (
          <Pressable
            key={booking.id}

            //gør det muligt at navigere til detaljesiden for at se mere information om bookingen i detaljesiden
            onPress={() =>
              router.push({
                pathname: '/reservation/[id]',
                params: {
                  id: booking.id,
                },
              })
            }

            //gør det muligt at trykke på en booking
            style={({ pressed }) => [
              styles.bookingRow,
              pressed && styles.bookingRowPressed,
            ]}
          >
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