// denne fil viser detaljerne for et valgt tilbud
// brugeren kan se udbyderen, behandling, tidspunkt, pris og booke tiden

import { useLocalSearchParams, useRouter } from 'expo-router';

import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

// henter vores tilbud
import { OFFERS } from '../../data/offers';

// importerer styling
import styles from '../../styles/offersStyles';

export default function OfferScreen() {
  const router = useRouter();

  // henter id'et på det tilbud brugeren har trykket på
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  // finder det valgte tilbud
  const offer = OFFERS.find((item) => item.id === id);

  // hvis tilbuddet ikke findes vises en fejlbesked
  if (!offer) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>
          Tilbuddet blev ikke fundet
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* tilbage-knap */}
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton} 
        >
          <Text style={styles.backButtonText}>
            ‹ Tilbage
          </Text>
        </Pressable>

        {/* behandling */}
        <Text style={styles.treatment}>
          {offer.treatment}
        </Text>

        {/* udbyderprofil - placeret tydeligt øverst */}
        <Pressable
          onPress={() =>
            router.push({
              pathname: '/provider/[id]',
              params: {
                id: offer.id,
              },
            })
          }
          style={({ pressed }) => [
            styles.providerCard,
            pressed && styles.buttonPressed,
          ]}
        >
          <View style={styles.providerAvatar}>
            <Text style={styles.providerAvatarText}>
              {offer.business.charAt(0)}
            </Text>
          </View>

          <View style={styles.providerInfo}>
            <Text style={styles.providerLabel}>
              Udbyder
            </Text>

            <Text style={styles.business}>
              {offer.business}
            </Text>

            <Text style={styles.providerRating}>
              ★ {offer.rating} ({offer.reviews}) · {offer.distance}
            </Text>
          </View>

          <Text style={styles.providerArrow}>
            ›
          </Text>
        </Pressable>

        {/* vigtig information om tilbuddet */}
        <View style={styles.detailsCard}>
          <View style={styles.detailBlock}>
            <Text style={styles.detailLabel}>
              Tid
            </Text>

            <Text style={styles.detailValue}>
              {offer.time}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailBlock}>
            <Text style={styles.detailLabel}>
              Pris
            </Text>

            <View style={styles.priceRow}>
              {offer.oldPrice && (
                <Text style={styles.oldPrice}>
                  {offer.oldPrice}
                </Text>
              )}

              <Text style={styles.price}>
                {offer.price}
              </Text>
            </View>
          </View>
        </View>

        {/* adresse */}
        <View style={styles.addressCard}>
          <Text style={styles.addressLabel}>
            Adresse
          </Text>

          <Text style={styles.address}>
            Nørrebrogade 45, 2200 København N
          </Text>
        </View>

        {/* information om behandlingen */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Om behandlingen
          </Text>

          <Text style={styles.description}>
            {offer.description}
          </Text>
        </View>
      </ScrollView>

      {/* fast bookingområde nederst */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomPriceLabel}>
            Pris
          </Text>

          <Text style={styles.bottomPrice}>
            {offer.price}
          </Text>
        </View>

        <Pressable
          onPress={() =>
            router.push({
              pathname: '/checkout/[id]',
              params: {
                id: offer.id,
              },
            })
          }
          style={({ pressed }) => [
            styles.bookButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.bookButtonText}>
            Book tid
          </Text>
        </Pressable>
      </View>
    </View>
  );
}