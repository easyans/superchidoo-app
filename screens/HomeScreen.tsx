import {
  Text,
  View,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useFavorites } from "../context/FavoritesContext";

export type HomeStackParamList = {
  HomeMain: undefined;
  NewTrip: undefined;
  PlanTrip: { trip: any };
  AIChat: undefined;
  MapScreen: undefined;
};

export type TabNavigatorParamList = {
  Home: undefined;
  Guides: undefined;
  Profile: undefined;
};

// Combined navigation prop type
type HomeScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList & TabNavigatorParamList
>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { favorites } = useFavorites();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Location Bar */}
        <View className="flex-row items-center px-4 mt-2">
          <Ionicons name="location-outline" size={20} color="#000" />
          <Text className="flex-1 text-sm font-medium ml-1.5">
            15 Water Street Fremont
          </Text>

          <View className="flex-row items-center">
            {/* Favorites Heart Icon with Badge */}
            <TouchableOpacity
              onPress={() => navigation.navigate("Favorites")}
              className="relative mr-4"
            >
              <Ionicons name="heart-outline" size={22} color="#000" />
              {favorites.length > 0 && (
                <View className="absolute -top-1 -right-1 bg-[#E223BFFF] rounded-full w-4 h-4 items-center justify-center">
                  <Text className="text-white text-[10px] font-bold">
                    {favorites.length}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            {/* Notifications Icon */}
            <Ionicons name="notifications-outline" size={22} color="#000" />
          </View>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 mx-4 my-4 px-3 rounded-lg h-11">
          <Ionicons name="search-outline" size={20} color="#E223BFFF" />
          <TextInput
            placeholder="Search..."
            placeholderTextColor="#E223BFFF"
            className="flex-1 mx-2"
          />
          <Ionicons name="mic-outline" size={20} color="#E223BFFF" />
        </View>

        {/* Trusted Picks */}
        <View className="flex-row justify-between items-center px-4 mb-3">
          <Text className="text-lg font-bold">Your trusted picks</Text>
          <Text className="text-[#E223BFFF] font-semibold text-sm">
            View all
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {[
            {
              title: "Chicken tacos",
              rating: 4.5,
              time: "15 min",
              cal: "500 Kal",
              price: "$30.00",
              img: "https://plus.unsplash.com/premium_photo-1664472676668-e55006c9dabb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2088",
            },
            {
              title: "Birria Tacos",
              rating: 4.5,
              time: "15 min",
              cal: "500 Kal",
              price: "$30.00",
              img: "https://plus.unsplash.com/premium_photo-1681406995009-36bf99ce02ad?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670",
            },
            {
              title: "Churos",
              rating: 4.5,
              time: "15 min",
              cal: "500 Kal",
              price: "$30.00",
              img: "https://i.ytimg.com/vi/VYqoOiQsV0A/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCHxNgjSHPWBqtqLTJXm875SjOgvw",
            },
            {
              title: "Birria DE Tacos",
              rating: 4.5,
              time: "15 min",
              cal: "500 Kal",
              price: "$30.00",
              img: "https://www.allrecipes.com/thmb/Onut1gFLnpNnpHhKgAqT3sZ2UJI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/65338-Birria-de-Res-Tacos-ddmfs-2x1-2564-c6e52a4c6d784c64950b0250e1df1fe2.jpg",
            },
          ].map((item, i) => (
            <View
              key={i}
              className="w-[180px] bg-white rounded-xl mr-3.5 p-2.5 border border-gray-100"
            >
              <Image
                source={{ uri: item.img }}
                className="w-full h-[100px] rounded-lg"
                resizeMode="cover"
              />
              <View className="mt-1">
                <View className="flex-row items-center">
                  <Ionicons name="star" color="#E223BFFF" size={14} />
                  <Text className="ml-1 text-xs text-gray-600">
                    {item.rating}
                  </Text>
                </View>
                <Text className="font-bold text-sm mt-1 text-gray-900">
                  {item.title}
                </Text>
                <Text className="text-gray-500 text-xs mt-0.5">
                  Cookie Heaven
                </Text>
                <View className="flex-row items-center mt-1">
                  <Ionicons name="time-outline" size={14} color="#E223BFFF" />
                  <Text className="text-[#E223BFFF] text-[11px] ml-1">
                    {item.time} | {item.cal}
                  </Text>
                </View>
                <View className="flex-row justify-between items-center mt-1.5">
                  <Text className="font-bold text-sm text-gray-900">
                    {item.price}
                  </Text>
                  <TouchableOpacity className="w-[26px] h-[26px] rounded-full bg-black justify-center items-center">
                    <Text className="text-white text-lg leading-[18px]">+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Recommended Section */}
        <Text className="text-lg font-bold px-4 mt-6 mb-3">Recommended</Text>

        {[
          {
            title: "Pescado",
            subtitle: "Superchido Chef",
            location: "34 Charlis Street",
            price: "$15.00",
            img: "https://images.unsplash.com/photo-1595531401542-d0bb33afbfbe?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670",
          },
          {
            title: "Elote",
            subtitle: "Cookie Heaven Fluttertop",
            location: "34 Charlis Street",
            price: "$15.00",
            img: "https://plus.unsplash.com/premium_photo-1725282495491-ac18e3c11edb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1287",
          },
          {
            title: "Glocomoli Chips",
            subtitle: "Cookie Heaven Fluttertop",
            location: "54 Summit Street",
            price: "$15.00",
            img: "https://plus.unsplash.com/premium_photo-1679435364525-ee3baca8e010?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1287",
          },
          {
            title: "Chocanito pibil",
            subtitle: "Cookie Heaven Fluttertop",
            location: "54 Summit Street",
            price: "$15.00",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBw4p30oZY6QsuflbnIg93yFyx6aRrtwmGbRDJIWAIGKqMmQr4etA7FK5FvWEM6imqdYLCSO6thPDz-PD3u1xpuRXrnMiy8lR0Ui6aSg",
          },
          {
            title: "Enchiladas",
            subtitle: "Cookie Heaven Fluttertop",
            location: "54 Summit Street",
            price: "$15.00",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQSeBf_tdfSaZD-2efeZCjQ7V568Dp_8vYnw&s",
          },
        ].map((item, i) => (
          <View
            key={i}
            className="flex-row bg-white mx-4 rounded-lg p-2.5 mb-2.5 shadow-md"
          >
            <Image
              source={{ uri: item.img }}
              className="w-[90px] h-[90px] rounded-lg"
            />
            <View className="flex-1 ml-2.5">
              <View className="bg-orange-500 self-start px-1.5 rounded">
                <Text className="text-white text-[10px] font-bold">
                  Bestseller
                </Text>
              </View>
              <Text className="text-[15px] font-bold mt-1">{item.title}</Text>
              <Text className="text-gray-500 text-xs">{item.subtitle}</Text>
              <View className="flex-row items-center mt-0.5">
                <Ionicons name="location-outline" size={14} color="#E223BFFF" />
                <Text className="text-[#E223BFFF] text-[11px] ml-1">
                  {item.location}
                </Text>
              </View>
              <View className="flex-row justify-between items-center mt-1.5">
                <Text className="font-bold text-sm">{item.price}</Text>
                <TouchableOpacity className="bg-black rounded-2xl px-2.5 py-1">
                  <Text className="text-white text-xs">+ Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
