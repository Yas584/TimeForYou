import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

import tabStyles from '../../styles/tabStyles';

export default function TabLayout() {
  return (
    <Tabs
  screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: '#15776D',
    tabBarInactiveTintColor: '#8F9896',
    tabBarStyle: tabStyles.tabBar,
    tabBarLabelStyle: tabStyles.label,
    sceneStyle: {
      backgroundColor: '#F8F9F8',
    },
  }}
>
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

      <Tabs.Screen
        name="map"
        options={{
          title: 'Kort',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="map-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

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