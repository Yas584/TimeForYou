import {
    Image,
    Pressable,
    ScrollView,
    Text,
    View,
  } from 'react-native';
  
  import { OFFERS } from '../../data/offers';
  import styles from '../../styles/homeStyles';
  import { useRouter } from 'expo-router';
  
  export default function HomeScreen() {
    const router = useRouter();
    const topOffers = OFFERS.filter(
      (item) => item.section === 'top'
    );
  
    const soonOffers = OFFERS.filter(
      (item) => item.section === 'soon'
    );
  
    const newOffers = OFFERS.filter(
      (item) => item.section === 'new'
    );
  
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
  
          <Text style={styles.time}>
            {item.time}
          </Text>
  
          <View style={styles.priceRow}>
            <Text style={styles.oldPrice}>
              {item.oldPrice}
            </Text>
  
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
        <View style={styles.locationBlock}>
          <Text style={styles.locationLabel}>
            Nuværende placering
          </Text>
  
          <Text style={styles.locationText}>
            København
          </Text>
        </View>
  
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          <Pressable style={styles.categoryChip}>
            <Text style={styles.categoryText}>
              Frisør
            </Text>
          </Pressable>
  
          <Pressable style={styles.categoryChip}>
            <Text style={styles.categoryText}>
              Negle
            </Text>
          </Pressable>
  
          <Pressable style={styles.categoryChip}>
            <Text style={styles.categoryText}>
              Massage
            </Text>
          </Pressable>
  
          <Pressable style={styles.categoryChip}>
            <Text style={styles.categoryText}>
              Beauty
            </Text>
          </Pressable>
        </ScrollView>
  
        <Text style={styles.sectionTitle}>
          Topvalg tæt på dig
        </Text>
  
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {topOffers.map(renderOfferCard)}
        </ScrollView>
  
        <Text style={styles.sectionTitle}>
          Inden for 2 timer
        </Text>
  
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {soonOffers.map(renderOfferCard)}
        </ScrollView>
  
        <Text style={styles.sectionTitle}>
          Ny i appen
        </Text>
  
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {newOffers.map(renderOfferCard)}
        </ScrollView>
      </ScrollView>
    );
  }