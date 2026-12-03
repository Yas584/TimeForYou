// denne fil viser detaljerne for en booking og giver mulighed for at annullere den

// henter bookingens id fra URL'en og bruges til navigation
import { useLocalSearchParams, useRouter } from 'expo-router'

import { useEffect, useState } from 'react'

import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native'

// bruges til at hente og slette gemte bookinger
import AsyncStorage from '@react-native-async-storage/async-storage'

import styles from '../../styles/reservationStyles'

// beskriver hvordan en booking ser ud, altså hvilke oplysninger den indeholder
type Booking = {
  id: string
  offerId: string
  business: string
  treatment: string
  time: string
  price: string
  name: string
  phone: string
  email: string
}

export default function ReservationScreen() {
  const router = useRouter()

  // henter id'et på den valgte booking
  const { id } = useLocalSearchParams<{
    id: string
  }>()

  // gemmer den valgte booking
  const [booking, setBooking] = useState<Booking | null>(null)

  // henter bookingen når siden åbnes
  useEffect(() => {
    const loadBooking = async () => {
      const savedBookings =
        await AsyncStorage.getItem('bookings')

        //hvis der ikke findes nogen bookinger, afsluttes funktionen
      if (!savedBookings) {
        return
      }

      //omdanner de gemte bookinger fra tekst til et array af bookinger
      const bookings: Booking[] =
        JSON.parse(savedBookings)

        //finder den valgte booking ud fra id'et og gemmer den i state
      const selectedBooking = bookings.find(
        (item) => item.id === id
      )

      // hvis den valgte booking findes, gemmes den i state
      if (selectedBooking) {
        setBooking(selectedBooking)
      }
    }
    loadBooking()
  }, [id])

  // annullerer den valgte booking
  const cancelBooking = async () => {
    if (!booking) {
      return
    }
    // henter alle gemte bookinger fra AsyncStorage
    const savedBookings =
      await AsyncStorage.getItem('bookings')

    if (!savedBookings) {
      return
    }

    const bookings: Booking[] =
      JSON.parse(savedBookings)

    const updatedBookings = bookings.filter(
      (item) => item.id !== booking.id
    )
    // opdaterer AsyncStorage med de resterende bookinger
    await AsyncStorage.setItem(
      'bookings',
      JSON.stringify(updatedBookings)
    )

    // sender brugeren tilbage til bookinger
    router.replace('/(tabs)/bookings')
  }

  // vises mens bookingen hentes
  if (!booking) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Henter booking...
        </Text>
      </View>
    )
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* tilbage-knap */}
      <Pressable
        onPress={() => router.back()}
        style={styles.backButton}
      >
        <Text style={styles.backButtonText}>
          Tilbage
        </Text>
      </Pressable>

      {/* udbyderprofil */}
      <Pressable
      //når man trykker på udbyderprofilen, navigeres der til udbyderens profilside, hvor udbyderens id sendes med som parameter
        onPress={() =>
          router.push({
            pathname: '/provider/[id]',
            params: {
              id: booking.offerId,
            },
          })
        }
        //når man trykker på udbyderprofilen, ændres baggrundsfarven for at give visuel feedback
        style={({ pressed }) => [
          styles.providerHero,
          pressed && styles.buttonPressed,
        ]}
      >
        {/* udbyderens avatar som viser det første bogstav i udbyderens navn */}
        <View style={styles.providerAvatarLarge}>

          <Text style={styles.providerAvatarLargeText}>
            {booking.business.charAt(0)}
          </Text>
        </View>

        <Text style={styles.providerHeroName}>
          {booking.business}
        </Text>

        <Text style={styles.providerHeroHint}>
          Se udbyderprofil
        </Text>
      </Pressable>

      {/* bookingens status */}
      <View style={styles.statusBox}>
        <Text style={styles.statusText}>
          Bekræftet
        </Text>

        <Text style={styles.statusSubtext}>
          Din tid er reserveret
        </Text>
      </View>

      <View style={styles.header}>
        <Text style={styles.treatment}>
          {booking.treatment}
        </Text>
      </View>

      {/* bookingens oplysninger, mock data */}
      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>
            Dato og tid
          </Text>

          <Text style={styles.detailValue}>
            {booking.time}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>
            Pris
          </Text>

          <Text style={styles.detailValue}>
            {booking.price}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>
            Adresse
          </Text>

          <Text style={styles.detailValue}>
            Vesterbrogade 12
          </Text>
        </View>
      </View>

      {/* brugerens oplysninger */}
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

      {/* knap til at annullere bookingen */}
      <Pressable
        onPress={() =>
          Alert.alert(
            'Annuller booking',
            'Er du sikker på, at du vil annullere din booking?',
            [
              {
                text: 'Nej',
                style: 'cancel',
              },
              {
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
  )
}