// Henter tilbudets id fra URL'en og bruges til navigation
import { useLocalSearchParams, useRouter } from 'expo-router';

// React state til inputfelterne
import { useState } from 'react';

// React Native-komponenter
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';

// AsyncStorage bruges til at gemme bookingen
import AsyncStorage from '@react-native-async-storage/async-storage';

// Tilbudsdata
import { OFFERS } from '../../data/offers';

// Styling til checkout-siden
import styles from '../../styles/checkoutStyles';

export default function CheckoutScreen() {
  // Bruges til navigation
  const router = useRouter();

  // Henter id'et på det tilbud brugeren vil booke
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  // Finder det valgte tilbud
  const offer = OFFERS.find((item) => item.id === id);

  // Gemmer brugerens oplysninger
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Vises hvis tilbuddet ikke findes
  if (!offer) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>
          Tilbuddet blev ikke fundet
        </Text>
      </View>
    );
  }

  // Gemmer bookingen når brugeren trykker på bekræft
  const saveBooking = async () => {
    // Opretter den nye booking
    const newBooking = {
      // Unikt id til bookingen
      id: Date.now().toString(),

      // Id på tilbuddet
      offerId: offer.id,

      // Information om tilbuddet
      business: offer.business,
      treatment: offer.treatment,
      time: offer.time,
      price: offer.price,
      image: offer.image,

      // Brugerens oplysninger
      name,
      phone,
      email,
    };

    // Henter tidligere bookinger
    const existingBookings =
      await AsyncStorage.getItem('bookings');

    // Omdanner dem til et array
    const bookings = existingBookings
      ? JSON.parse(existingBookings)
      : [];

    // Tilføjer den nye booking
    bookings.push(newBooking);

    // Gemmer alle bookinger igen
    await AsyncStorage.setItem(
      'bookings',
      JSON.stringify(bookings)
    );

    // Sender brugeren videre til bekræftelsessiden
    // og sender emailen med
    router.push({
      pathname: '/confirmation',
      params: {
        email: email,
      },
    });
  };

  return (
    <View style={styles.container}>
      {/* Indholdet kan scrolles */}
      <ScrollView
        style={styles.scroll}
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

        {/* Udbyder og behandling */}
        <View style={styles.header}>
          <Text style={styles.business}>
            {offer.business}
          </Text>

          <Text style={styles.treatment}>
            {offer.treatment}
          </Text>
        </View>

        {/* Tydelig boks med tidspunkt */}
        <View style={styles.timeCard}>
          <Text style={styles.timeLabel}>
            Tid
          </Text>

          <Text style={styles.timeValue}>
            {offer.time}
          </Text>
        </View>

        {/* Brugerens oplysninger */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>
            Dine oplysninger
          </Text>

          {/* Navn */}
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Navn"
            placeholderTextColor="#9AA19F"
            style={styles.input}
          />

          {/* Telefonnummer */}
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Telefonnummer"
            placeholderTextColor="#9AA19F"
            keyboardType="phone-pad"
            style={styles.input}
          />

          {/* Email */}
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor="#9AA19F"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        {/* Samlet pris */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>
            I alt
          </Text>

          <Text style={styles.totalPrice}>
            {offer.price}
          </Text>
        </View>
      </ScrollView>

      {/* Fast knap nederst */}
      <View style={styles.bottomBar}>
        <Pressable
          onPress={saveBooking}
          style={({ pressed }) => [
            styles.confirmButton,
            pressed && styles.confirmButtonPressed,
          ]}
        >
          <Text style={styles.confirmButtonText}>
            Bekræft booking
          </Text>
        </Pressable>
      </View>
    </View>
  );
}