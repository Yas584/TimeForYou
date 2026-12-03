// dette er forsiden af appen, hvor brugeren kan se og filtrere forskellige tilbud

import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useState } from 'react';

// importerer vores tilbudsdata
import { OFFERS } from '../../data/offers';

// importerer styling til forsiden
import styles from '../../styles/homeStyles';

// bruges til navigation mellem sider
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  // gemmer brugerens søgning
  const [search, setSearch] = useState('');

  // gemmer den valgte kategori
  const [selectedCategory, setSelectedCategory] = useState('Alle');

  // kategorier der kan vælges
  const categories = ['Alle', 'Frisør', 'Negle', 'Massage'];

  // filtrerer tilbud ud fra både søgning og kategori
  const filteredOffers = OFFERS.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.business.toLowerCase().includes(searchText) ||
      item.treatment.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === 'Alle' ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // tilbud der er ledige snart
  const soonOffers = filteredOffers.filter(
    (item) => item.section === 'soon'
  );

  // populære tilbud
  const topOffers = filteredOffers.filter(
    (item) => item.section === 'top'
  );

  // bygger et tilbudskort
  const renderOfferCard = (item: (typeof OFFERS)[number]) => (
    <Pressable
      key={item.id}
      onPress={() =>
        router.push({
          pathname: '/offer/[id]',
          params: { id: item.id },
        })
      }
      style={({ pressed }) => [
        styles.offerCard,
        pressed && styles.cardPressed,
      ]}
    >
      <Image
        source={item.image}
        style={styles.offerImage}
        resizeMode="cover"
      />

      <View style={styles.offerContent}>
        <Text style={styles.business}>
          {item.business}
        </Text>

        <Text style={styles.treatment}>
          {item.treatment}
        </Text>

        <Text style={styles.rating}>
          ★ {item.rating} ({item.reviews}) · {item.distance}
        </Text>

        <Text style={styles.time}>
          {item.time}
        </Text>

        <View style={styles.priceRow}>
          {item.oldPrice && (
            <Text style={styles.oldPrice}>
              {item.oldPrice}
            </Text>
          )}

          <Text style={styles.price}>
            {item.price}
          </Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* søgefelt */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Søg efter behandling eller salon"
          placeholderTextColor="#8A9291"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* kategorifiltre */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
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

      {/* tilbud der er ledige snart */}
      {soonOffers.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Ledigt snart
          </Text>

          {soonOffers.map(renderOfferCard)}
        </View>
      )}

      {/* populære tilbud */}
      {topOffers.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Populært tæt på dig
          </Text>

          {topOffers.map(renderOfferCard)}
        </View>
      )}

      {/* vises hvis der ikke findes nogen resultater */}
      {filteredOffers.length === 0 && (
        <Text style={styles.noResults}>
          Ingen tilbud matcher din søgning.
        </Text>
      )}
    </ScrollView>
  );
}