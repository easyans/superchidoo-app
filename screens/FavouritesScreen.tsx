import { Text, View, ScrollView, Image, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../context/FavoritesContext";

const FavoritesScreen = () => {
  const { favorites, removeFavorite, isFavorite } = useFavorites();

  if (favorites.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="px-4 py-3 border-b border-gray-100">
          <Text className="text-xl font-bold text-gray-900">
            My Favorites ❤️
          </Text>
        </View>
        <View className="flex-1 justify-center items-center px-8">
          <Ionicons name="heart-outline" size={80} color="#E5E7EB" />
          <Text className="text-xl font-bold text-gray-400 mt-4">
            No favorites yet
          </Text>
          <Text className="text-sm text-gray-400 text-center mt-2">
            Start adding your favorite items from the menu!
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-3 border-b border-gray-100">
        <Text className="text-xl font-bold text-gray-900">My Favorites ❤️</Text>
        <Text className="text-sm text-gray-500 mt-1">
          {favorites.length} {favorites.length === 1 ? "item" : "items"}
        </Text>
      </View>

      {/* Favorites List */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {favorites.map((item) => (
          <View
            key={item.id}
            className="flex-row bg-white mx-4 mt-3 rounded-xl overflow-hidden"
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 2,
            }}
          >
            {/* Item Image */}
            <Image
              source={{ uri: item.image }}
              className="w-28 h-32"
              resizeMode="cover"
            />

            {/* Item Details */}
            <View className="flex-1 p-3">
              {/* Top Row - Name and Heart */}
              <View className="flex-row justify-between items-start mb-1">
                <View className="flex-1 mr-2">
                  <Text
                    className="font-bold text-sm text-gray-900"
                    numberOfLines={1}
                  >
                    {item.name}
                  </Text>
                  <Text className="text-xs text-gray-500 mt-0.5">
                    {item.serves}
                  </Text>
                </View>

                {/* Heart Icon - Remove from favorites */}
                <TouchableOpacity
                  onPress={() => removeFavorite(item.id)}
                  className="p-1"
                >
                  <Ionicons name="heart" size={20} color="#E223BFFF" />
                </TouchableOpacity>
              </View>

              {/* Veg/Non-Veg Indicator */}
              <View
                className={`self-start mb-1.5 border ${
                  item.isVeg ? "border-green-600" : "border-red-600"
                }`}
                style={{ width: 16, height: 16, padding: 2 }}
              >
                <View
                  className={`flex-1 rounded-full ${
                    item.isVeg ? "bg-green-600" : "bg-red-600"
                  }`}
                />
              </View>

              {/* Description */}
              <Text
                className="text-xs text-gray-600 leading-4"
                numberOfLines={2}
              >
                {item.description}
              </Text>

              {/* Bottom Row - Rating, Price, Add Button */}
              <View className="flex-row justify-between items-center mt-2">
                <View className="flex-row items-center">
                  <Ionicons name="star" size={12} color="#E223BFFF" />
                  <Text className="text-xs text-gray-600 ml-1">
                    {item.rating}
                  </Text>
                </View>

                <View className="flex-row items-center">
                  <Text className="font-bold text-sm text-gray-900 mr-2">
                    {item.price}
                  </Text>
                  <TouchableOpacity className="bg-black px-3 py-1 rounded-lg">
                    <Text className="text-white text-xs font-semibold">
                      + Add
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default FavoritesScreen;
