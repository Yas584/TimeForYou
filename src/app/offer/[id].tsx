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

// Vores tilbudsdata
import { OFFERS } from '../../data/offers';

// Styling til tilbudsdetalje-siden
import styles from '../../styles/offersStyles';

export default function OfferScreen() {
  // Bruges til navigation
  const router = useRouter();

  // Henter id'et på det tilbud brugeren har trykket på
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  // Finder det rigtige tilbud i OFFERS
  const offer = OFFERS.find((item) => item.id === id);

  // Hvis tilbuddet ikke findes, vises en fejlbesked
  if (!offer) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>
          Tilbuddet blev ikke fundet
        </Text>
      </View>
    );
  }

 // Midlertidig lokation til kortet
const providerLocation = {
    latitude: 55.6761,
    longitude: 12.5683,
  };

  return (
    <View style={styles.container}>
      {/* Indholdet på siden kan scrolles */}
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

        {/* Udbydernavn */}
        <Text style={styles.business}>
          {offer.business}
        </Text>

        {/* Klikbar udbyderprofil */}
        
        {/* Behandling */}
        <Text style={styles.treatment}>
          {offer.treatment}
        </Text>

        {/* Bookinginformation */}
        <View style={styles.detailsCard}>
          {/* Tidspunkt */}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>
              Tid
            </Text>

            <Text style={styles.detailValue}>
              {offer.time}
            </Text>
          </View>

          {/* Pris */}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>
              Pris
            </Text>

            <View style={styles.priceRow}>
              <Text style={styles.oldPrice}>
                {offer.oldPrice}
              </Text>

              <Text style={styles.price}>
                {offer.price}
              </Text>
            </View>
          </View>

          {/* Adresse */}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>
              Adresse
            </Text>

            <Text style={styles.detailValue}>
              Nørrebrogade 45, 2200 København N
            </Text>
          </View>
        </View>

        {/* Kort information om ydelsen */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Om behandlingen
          </Text>

          {/* Viser beskrivelsen fra det valgte tilbud */}
            <Text style={styles.description}>
            {offer.description}
            </Text>
        </View>

        {/* Kort med udbyderens placering */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Lokation
          </Text>

          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: providerLocation.latitude,
                longitude: providerLocation.longitude,
                latitudeDelta: 0.015,
                longitudeDelta: 0.015,
              }}
            >
              {/* Markør der viser udbyderens placering */}
              <Marker
                coordinate={providerLocation}
                title={offer.business}
                description="København"
              />
            </MapView>
          </View>
        </View>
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
            styles.providerButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.providerButtonText}>
            Se udbyderprofil
          </Text>
        </Pressable>

      </ScrollView>

      {/* Fast område nederst med booking-knap */}
    <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomPriceLabel}>
            Pris
          </Text>

          <Text style={styles.bottomPrice}>
            {offer.price}
          </Text>
        </View>
              
        {/* Sender brugeren videre til checkout */}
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