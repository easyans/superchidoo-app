import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import OrdersScreen from "../screens/OrdersScreen";
import SavedScreen from "../screens/SavedScreen";
import ProfileScreen from "../screens/ProfileScreen";
import HomeStack from "./HomeStack"; // Import your HomeStack instead!

// REMOVE these local components - they're overriding your real screens!
// const HomeScreen = () => (
//   <View style={styles.container}>
//     <Text>Home Screen</Text>
//   </View>
// );

// const ProfileScreen = () => (
//   <View style={styles.container}>
//     <Text>Profile Screen</Text>
//   </View>
// );

const TabNavigator = () => {
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#EB10DDFF",
        tabBarInactiveTintColor: "#666",
        tabBarStyle: { backgroundColor: "#fff", borderTopWidth: 0 },
        tabBarIconStyle: { marginBottom: -3 },
        tabBarLabelStyle: { fontSize: 12 },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack} // Use HomeStack here!
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Menu"
        component={SavedScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="menu" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen} // Import this from ../screens/ProfileScreen
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" color={color} size={size} />
          ),
        }}
      />

    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default TabNavigator;
