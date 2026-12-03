import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { useState } from 'react';

// importerer MapView og Marker til at vise kort og markører
import MapView, { Marker } from 'react-native-maps';

// importerer styling til kort-siden
import styles from '../../styles/mapStyles';

// eksporterer MapScreen-funktionen som standard, som viser kort-siden i appen
export default function MapScreen() {

  // gemmer hvilken kategori brugeren har valgt
  const [selectedCategory, setSelectedCategory] = useState('Alle');

  // midlertidig placering for brugeren i København
  const userLocation = {
    latitude: 55.6761,
    longitude: 12.5683,
  };

  // eksempeldata med forskellige udbydere og deres placeringer
  const providers = [
    {
      id: '1',
      name: 'Nails Gallery',
      category: 'Negle',
      latitude: 55.6802,
      longitude: 12.5708,
    },
    {
      id: '2',
      name: 'Nordic Hair',
      category: 'Frisør',
      latitude: 55.6728,
      longitude: 12.5615,
    },
    {
      id: '3',
      name: 'Calm Studio',
      category: 'Massage',
      latitude: 55.6785,
      longitude: 12.5772,
    },
    {
      id: '4',
      name: 'Beauty Studio',
      category: 'Negle',
      latitude: 55.6834,
      longitude: 12.5539,
    },
    {
      id: '5',
      name: 'City Hair',
      category: 'Frisør',
      latitude: 55.6689,
      longitude: 12.5738,
    },
    {
      id: '6',
      name: 'Glow Nails',
      category: 'Negle',
      latitude: 55.6747,
      longitude: 12.5855,
    },
    {
      id: '7',
      name: 'Balance Massage',
      category: 'Massage',
      latitude: 55.6861,
      longitude: 12.5794,
    },
    {
      id: '8',
      name: 'Hair Room',
      category: 'Frisør',
      latitude: 55.6705,
      longitude: 12.5498,
    },
  ];

  // kategorier som brugeren kan filtrere kortet efter
  const categories = ['Alle', 'Frisør', 'Negle', 'Massage'];

  // filtrerer udbyderne ud fra den valgte kategori
  const filteredProviders =
    selectedCategory === 'Alle'
      ? providers
      : providers.filter(
          (provider) => provider.category === selectedCategory
        );

  return (
    <View style={styles.container}>

      {/* viser overskrift og undertekst på kort-siden */}
      <View style={styles.header}>
        <Text style={styles.title}>
          I nærheden
        </Text>

        <Text style={styles.subtitle}>
          Se last-minute tider tæt på dig
        </Text>
      </View>

      {/* viser kategorier som brugeren kan filtrere kortet efter */}
      <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryRow}
        >
        {categories.map((category) => (
          <Pressable
            key={category}
            onPress={() => setSelectedCategory(category)}
            style={[
              styles.categoryChip,
              selectedCategory === category &&
                styles.activeCategoryChip,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category &&
                  styles.activeCategoryText,
              ]}
            >
              {category}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* viser kortet med brugerens placering som udgangspunkt */}
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.03,
          longitudeDelta: 0.03,
        }}
      >

        {/* markerer brugerens nuværende placering */}
        <Marker
          coordinate={userLocation}
          title="Din placering"
          pinColor="blue"
        />

        {/* gennemgår de filtrerede udbydere og placerer en markør for hver på kortet */}
        {filteredProviders.map((provider) => (
          <Marker
            key={provider.id}
            coordinate={{
              latitude: provider.latitude,
              longitude: provider.longitude,
            }}
            title={provider.name}
            description={provider.category}
          />
        ))}
      </MapView>
    </View>
  );
}