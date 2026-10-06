// Henter tilbudets id fra URL'en og bruges til navigation
import { useLocalSearchParams, useRouter } from 'expo-router';

// React Native-komponenter
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

// Kort og markør
import MapView, { Marker } from 'react-native-maps';

// Vores tilbud
import { OFFERS } from '../../data/offers';

// Styling til udbyderprofilen
import styles from '../../styles/providerStyles';

export default function ProviderScreen() {
  // Bruges til navigation
  const router = useRouter();

  // Henter id'et på det tilbud vi kom fra
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  // Finder det rigtige tilbud
  const offer = OFFERS.find((item) => item.id === id);

  // Hvis tilbuddet ikke findes, vises en fejlbesked
  if (!offer) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>
          Udbyderen blev ikke fundet
        </Text>
      </View>
    );
  }

  // Finder alle aktive tilbud fra samme udbyder
  const providerOffers = OFFERS.filter(
    (item) => item.business === offer.business
  );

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

      {/* Udbyderens profil */}
      <View style={styles.profileSection}>
        {/* Rund profil med første bogstav */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {offer.business.charAt(0)}
          </Text>
        </View>

        {/* Udbyderens navn */}
        <Text style={styles.business}>
          {offer.business}
        </Text>

        {/* Udbyderens kategori */}
        <Text style={styles.category}>
          {offer.category}
        </Text>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <Text style={styles.rating}>
            ★ 4,8
          </Text>

          <Text style={styles.ratingText}>
            42 anmeldelser
          </Text>
        </View>
      </View>

      {/* Kort beskrivelse af udbyderen */}
      <Text style={styles.description}>
        Professionel behandling med fokus på kvalitet,
        god service og en tryg oplevelse.
      </Text>

      {/* Adresse under kortet */}
      <Text style={styles.address}>
        København
      </Text>

      {/* Kundeanmeldelser */}
      <Text style={styles.sectionTitle}>
        Det siger kunderne
      </Text>

      <View style={styles.reviewCard}>
        <Text style={styles.reviewStars}>
          ★★★★★
        </Text>

        <Text style={styles.reviewText}>
          “Super god oplevelse og meget professionel behandling.”
        </Text>

        <Text style={styles.reviewAuthor}>
          Tidligere kunde
        </Text>
      </View>

      <View style={styles.reviewCard}>
        <Text style={styles.reviewStars}>
          ★★★★★
        </Text>

        <Text style={styles.reviewText}>
          “Nem booking og virkelig god service. Jeg kommer gerne igen.”
        </Text>

        <Text style={styles.reviewAuthor}>
          Tidligere kunde
        </Text>
      </View>

      {/* Udbyderens aktive tilbud */}
      <Text style={styles.sectionTitle}>
        Aktive tilbud
      </Text>

      {providerOffers.map((item) => (
        <Pressable
          key={item.id}

          // Åbner checkout-siden for det valgte tilbud
          onPress={() =>
            router.push({
              pathname: '/checkout/[id]',
              params: {
                id: item.id,
              },
            })
          }

          style={({ pressed }) => [
            styles.offerCard,
            pressed && styles.offerCardPressed,
          ]}
        >
          {/* Behandling */}
          <View>
            <Text style={styles.offerTreatment}>
              {item.treatment}
            </Text>

            <Text style={styles.offerTime}>
              {item.time}
            </Text>
          </View>

          {/* Pris */}
          <Text style={styles.offerPrice}>
            {item.price}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}