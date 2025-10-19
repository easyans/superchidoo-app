// import { StyleSheet } from "react-native";
// import React from "react";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import HomeScreen from "../screens/HomeScreen";

// export type HomeStackParamList = {
//   HomeMain: undefined;
//   NewTrip: undefined;
//   PlanDinner: { dinner: any };
// };

// const HomeStack = () => {
//   const Stack = createNativeStackNavigator<HomeStackParamList>();
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="HomeMain" component={HomeScreen} />
//     </Stack.Navigator>
//   );
// };

// export default HomeStack;

// const styles = StyleSheet.create({});

import { StyleSheet } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import FavoritesScreen from "../screens/FavouritesScreen";

export type HomeStackParamList = {
  HomeMain: undefined;
  Favorites: undefined;
  NewTrip: undefined;
  PlanDinner: { dinner: any };
};

const HomeStack = () => {
  const Stack = createNativeStackNavigator<HomeStackParamList>();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="Favorites" component={FavoritesScreen} />
    </Stack.Navigator>
  );
};

export default HomeStack;

const styles = StyleSheet.create({});
