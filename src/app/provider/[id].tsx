//fil til udbyderprofilen hvor vi viser udbyderens informationer og aktive tilbud

// henter tilbudets id fra URL'en og bruges til navigation
import { useLocalSearchParams, useRouter } from 'expo-router';

// React Native-komponenter
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

// importerer tilbudsdata
import { OFFERS } from '../../data/offers';

// Styling til udbyderprofilen
import styles from '../../styles/providerStyles';

export default function ProviderScreen() {
  // bruges til navigation
  const router = useRouter();

  // henter id'et på det tilbud vi kom fra
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  // finder det rigtige tilbud
  const offer = OFFERS.find((item) => item.id === id);

  // hvis tilbuddet ikke findes vises en fejlbesked
  if (!offer) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>
          Udbyderen blev ikke fundet
        </Text>
      </View>
    );
  }

  // finder alle aktive tilbud fra samme udbyder
  const providerOffers = OFFERS.filter(
    (item) => item.business === offer.business
  );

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

      {/* udbyderens profil */}
      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {offer.business.charAt(0)}
          </Text>
        </View>

        <Text style={styles.business}>
          {offer.business}
        </Text>

        <Text style={styles.category}>
          {offer.category}
        </Text>

        <View style={styles.ratingRow}>
          <Text style={styles.rating}>
            ★ 4,8
          </Text>

          <Text style={styles.ratingText}>
            42 anmeldelser
          </Text>
        </View>
      </View>

      {/* kort beskrivelse */}
      <Text style={styles.description}>
        Professionel behandling med fokus på kvalitet,
        god service og en tryg oplevelse.
      </Text>

      <Text style={styles.address}>
        København
      </Text>

      {/* kundeanmeldelser */}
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

      {/* aktive tilbud fra samme udbyder */}
      <Text style={styles.sectionTitle}>
        Aktive tilbud
      </Text>

      {providerOffers.map((item) => (
        <Pressable
          key={item.id}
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
          <View>
            <Text style={styles.offerTreatment}>
              {item.treatment}
            </Text>

            <Text style={styles.offerTime}>
              {item.time}
            </Text>
          </View>

          <Text style={styles.offerPrice}>
            {item.price}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}