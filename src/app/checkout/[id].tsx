// denne fil viser checkout-siden, hvor brugeren kan indtaste sine oplysninger og bekræfte bookingen af et valgt tilbud.
// importerer funktioner til navigation og til at hente tilbudets id fra URL'en
import { useLocalSearchParams, useRouter } from 'expo-router';

// importerer useState til at gemme brugerens input
import { useState } from 'react';

import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';

// importerer AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

// importerer vores tilbudsdata
import { OFFERS } from '../../data/offers';


import styles from '../../styles/checkoutStyles';


export default function CheckoutScreen() {
  const router = useRouter();

  // henter id'et på det tilbud brugeren vil booke
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  // finder det valgte tilbud ud fra id'et
  const offer = OFFERS.find((item) => item.id === id);

  // gemmer brugerens oplysninger fra inputfelterne
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // viser en fejlbesked hvis tilbuddet ikke findes
  if (!offer) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>
          Tilbuddet blev ikke fundet
        </Text>
      </View>
    );
  }

  // gemmer den nye booking, når brugeren trykker på bekræft booking
  // gemmer virksomheden, behandlingen, tidspunktet, prisen og brugerens oplysninger i AsyncStorage
  const saveBooking = async () => {
    const newBooking = {
      id: Date.now().toString(),
      offerId: offer.id,

      business: offer.business,
      treatment: offer.treatment,
      time: offer.time,
      price: offer.price,
      image: offer.image,

      name,
      phone,
      email,
    };

    // henter tidligere gemte bookinger fra AsyncStorage
    const existingBookings =
      await AsyncStorage.getItem('bookings');

    // omdanner de gemte bookinger til et array
    const bookings = existingBookings
      ? JSON.parse(existingBookings)
      : [];

    // tilføjer den nye booking i array
    bookings.push(newBooking);

    // gemmer den opdaterede liste med bookinger
    await AsyncStorage.setItem(
      'bookings',
      JSON.stringify(bookings)
    );

    // sender brugeren videre til bekræftelsessiden
    router.push({
      pathname: '/confirmation',
      params: {
        email: email,
      },
    });
  };

  return (
    <View style={styles.container}>
      {/* gør indholdet på siden muligt at scrolle */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>
            Tilbage
          </Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.business}>
            {offer.business}
          </Text>

          <Text style={styles.treatment}>
            {offer.treatment}
          </Text>
        </View>

        <View style={styles.timeCard}>
          <Text style={styles.timeLabel}>
            Tid
          </Text>

          <Text style={styles.timeValue}>
            {offer.time}
          </Text>
        </View>

        {/* inputfelter til brugerens oplysninger */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>
            Dine oplysninger
          </Text>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Navn"
            placeholderTextColor="#9AA19F"
            style={styles.input}
          />

          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Telefonnummer"
            placeholderTextColor="#9AA19F"
            keyboardType="phone-pad"
            style={styles.input}
          />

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

        {/* viser den samlede pris */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>
            I alt
          </Text>

          <Text style={styles.totalPrice}>
            {offer.price}
          </Text>
        </View>
      </ScrollView>

      {/* knap nederst på siden til at bekræfte bookingen */}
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