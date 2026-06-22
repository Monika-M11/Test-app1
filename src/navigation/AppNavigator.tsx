import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import StartScreen from "../screens/StartScreen";
import HomeScreen from "../screens/HomeScreen";
import ContactScreen from "../screens/ContactScreen";
import SettingsScreen from "../screens/SettingsScreen";
import ProfileScreen from "../screens/ProfileScreen";

import { RootStackParamList } from "../types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function BottomTabs() {
  const insets = useSafeAreaInsets();

  return (
   <Tab.Navigator
  screenOptions={({ route }) => ({
    tabBarStyle: {
      position: "absolute",
      left: 15,
      right: 15,
      bottom: insets.bottom + 10,
      height: 65,
      borderRadius: 20,
      paddingBottom: 8,
      paddingTop: 8,
    },

    tabBarIcon: ({ color, size }) => {
      let iconName: keyof typeof Ionicons.glyphMap;

      switch (route.name) {
        case "Home":
          iconName = "home";
          break;

        case "Contact":
          iconName = "call";
          break;

        case "Profile":
          iconName = "person";
          break;


        case "Settings":
          iconName = "settings";
          break;

        default:
          iconName = "home";
      }

      return (
        <Ionicons
          name={iconName}
          size={size}
          color={color}
        />
      );
    },

    tabBarActiveTintColor: "#2563EB",
    tabBarInactiveTintColor: "#9CA3AF",

    headerStyle: {
      backgroundColor: "#2563EB",
    },

    headerTintColor: "#fff",

    headerTitleStyle: {
      fontWeight: "700",
    },
  })}
>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Contact" component={ContactScreen} />
       <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Start"
          component={StartScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Main"
          component={BottomTabs}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

