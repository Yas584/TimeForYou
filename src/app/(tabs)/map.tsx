// React Native-komponenter
import {
    Text,
    View,
  } from 'react-native';
  
  // Kort-komponenten
  import MapView, { Marker } from 'react-native-maps';
  
  // Styling til kort-siden
  import styles from '../../styles/mapStyles';
  
  export default function MapScreen() {
    // Midlertidig placering for brugeren i København
    // Eksempler på udbydere rundt omkring i København
    const userLocation = {
        latitude: 55.6761,
        longitude: 12.5683,
      };
const providers = [
    {
      id: '1',
      name: 'Nails Gallery',
      latitude: 55.6802,
      longitude: 12.5708,
    },
    {
      id: '2',
      name: 'Nordic Hair',
      latitude: 55.6728,
      longitude: 12.5615,
    },
    {
      id: '3',
      name: 'Calm Studio',
      latitude: 55.6785,
      longitude: 12.5772,
    },
    {
      id: '4',
      name: 'Beauty Studio',
      latitude: 55.6834,
      longitude: 12.5539,
    },
    {
      id: '5',
      name: 'City Hair',
      latitude: 55.6689,
      longitude: 12.5738,
    },
    {
      id: '6',
      name: 'Glow Nails',
      latitude: 55.6747,
      longitude: 12.5855,
    },
    {
      id: '7',
      name: 'Balance Massage',
      latitude: 55.6861,
      longitude: 12.5794,
    },
    {
      id: '8',
      name: 'Hair Room',
      latitude: 55.6705,
      longitude: 12.5498,
    },
  ];
  
    return (
      <View style={styles.container}>
        {/* Overskrift */}
        <View style={styles.header}>
          <Text style={styles.title}>
            I nærheden
          </Text>
  
          <Text style={styles.subtitle}>
            Se last-minute tider tæt på dig
          </Text>
        </View>
  
        {/* Kortet */}
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: userLocation.latitude,
            longitude: userLocation.longitude,
            latitudeDelta: 0.03,
            longitudeDelta: 0.03,
          }}
        >
          {/* Brugerens placering */}
          <Marker
            coordinate={userLocation}
            title="Din placering"
            pinColor="blue"
          />
  
          {/* Udbydere på kortet */}
          {providers.map((provider) => (
            <Marker
              key={provider.id}
              coordinate={{
                latitude: provider.latitude,
                longitude: provider.longitude,
              }}
              title={provider.name}
            />
          ))}
        </MapView>
      </View>
    );
  }