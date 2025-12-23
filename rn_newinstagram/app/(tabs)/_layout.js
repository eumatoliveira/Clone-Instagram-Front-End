import { StatusBar } from 'expo-status-bar';
import { Tabs } from 'expo-router';
import { Home, Search, PlusSquare, Film, User } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import { useColorScheme, View } from 'react-native';
import CustomAvatar from '../../components/CustomAvatar';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const bgColor = isDark ? Colors.backgroundDark : Colors.backgroundLight;
  const textColor = isDark ? Colors.textDark : Colors.textLight;
  const borderColor = isDark ? Colors.borderDark : Colors.borderLight;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: bgColor,
          borderTopColor: borderColor,
          borderTopWidth: 0.5,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textGray,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Home size={28} color={color} fill={focused ? color : 'none'} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => <Search size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: 'Create',
          tabBarIcon: ({ color }) => <PlusSquare size={30} color={color} />,
        }}
      />
      <Tabs.Screen
        name="reels"
        options={{
          title: 'Reels',
          tabBarIcon: ({ color, focused }) => (
            <Film size={28} color={color} fill={focused ? color : 'none'} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <View style={{ 
              borderRadius: 15, 
              borderWidth: focused ? 1 : 0, 
              borderColor: color,
              padding: 1 
            }}>
              <CustomAvatar uri="https://i.pravatar.cc/150?u=me" size={24} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
