//layout for appens tabs inklusiv definition af tabbaren og hvilke skærme der hører til hver tab

//importerer ikoner fra Expo Vector Icons
import { Ionicons } from '@expo/vector-icons';

//importerer Tabs-komponenten fra Expo Router
import { Tabs } from 'expo-router';

//importerer styling til tabbaren
import tabStyles from '../../styles/tabStyles';

//eksporterer TabLayout-komponenten som standard. Komponenten styrer navigationen mellem de forskellige tabs.
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        //skjuler standard-headeren øverst på skærmen
        headerShown: false,

        //farve på den aktive/valgte tab
        tabBarActiveTintColor: '#15776D',

        //farve på tabs, der ikke er aktive
        tabBarInactiveTintColor: '#8F9896',

        //styling af selve tabbaren
        tabBarStyle: tabStyles.tabBar,

        //styling af tekst-labels under ikonerne
        tabBarLabelStyle: tabStyles.label,

        //baggrundsfarve på skærmene i tabs-navigationen
        sceneStyle: {
          backgroundColor: '#F8F9F8',
        },
      }}
    >
      {/* 
        Definerer første fane i baren "Udforsk", hvor filen index.tsx bruges som skærm
      */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Udforsk',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="compass-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* 
        Definerer anden fane i baren "Kort", hvor filen map.tsx bruges som skærm
      */}
      <Tabs.Screen
        name="map"
        options={{
          title: 'Kort',

          // Kort-ikon til tabbaren
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="map-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* 
        Definerer tredje fane i baren "Bookinger", hvor filen bookings.tsx bruges som skærm
      */}
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'Bookinger',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="calendar-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}