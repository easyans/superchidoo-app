import {
  Text,
  View,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../context/FavoritesContext";

// Menu data with images for categories
const menuCategories = [
  {
    id: "1",
    name: "TACO",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&auto=format&fit=crop&q=60",
  },
  {
    id: "2",
    name: "QUESADILLA",
    image:
      "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300&auto=format&fit=crop&q=60",
  },
  {
    id: "3",
    name: "Drink",
    image:
      "https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=300&auto=format&fit=crop&q=60",
  },
  {
    id: "4",
    name: "Sides",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&auto=format&fit=crop&q=60",
  },
];

const menuItems = [
  // QUESADILLAS
  {
    id: "1",
    name: "TINGA QUESADILLA",
    description:
      'Pulled chicken thigh, roasted tomato-chile sauce, coriander-onion, oaxacan cheese, 8" flour tortilla. Served with salsa.',
    price: "$21",
    serves: "Serves 2 people",
    isVeg: false,
    rating: 4.2,
    category: "QUESADILLA",
    image:
      "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "2",
    name: "CHORIZO QUESADILLA",
    description:
      "A bold and flavourful quesadilla packed with authentic Mexican chorizo, melted cheese, fresh coriander, and onion. Wrapped in a soft 8-inch flour tortilla and grilled to perfection.",
    price: "$21",
    serves: "Serves 2 people",
    isVeg: false,
    rating: 4.3,
    category: "QUESADILLA",
    image:
      "https://sideofveggies.com/wp-content/uploads/2022/05/DSC_6426-scaled.jpg",
  },
  {
    id: "3",
    name: "HONGOS QUESADILLA",
    description:
      'Grilled garlic mushrooms, coriander-onion, oaxacan cheese, 8" flour tortilla. Served with salsa.',
    price: "$20",
    serves: "Serves 3 people",
    isVeg: true,
    rating: 4.1,
    category: "QUESADILLA",
    image:
      "https://food.fnr.sndimg.com/content/dam/images/food/fullset/2011/11/4/0/CCMYC207_Cheese-and-Mushroom-Quesadillas-Quesadillas-de-Queso-y-Hongos_s4x3.jpg.rend.hgtvcom.1280.720.suffix/1371600264982.webp",
  },
  {
    id: "4",
    name: "CAULIFLOWER QUESADILLA",
    description:
      "A deliciously smoky quesadilla filled with tender cauliflower marinated in rich adobo, melted cheese, fresh coriander, and onion. Grilled in a soft 8-inch flour tortilla until golden and crispy.",
    price: "$20",
    serves: "Serves 3 people",
    isVeg: true,
    rating: 4.2,
    category: "QUESADILLA",
    image:
      "https://foodtolive.com/healthy-blog/wp-content/uploads/sites/3/2018/09/Cauliflower-Quesadilla-main.jpg",
  },

  // TACOS
  {
    id: "5",
    name: "CLASSIC TACO",
    description:
      "Traditional Mexican taco with seasoned beef, fresh lettuce, tomatoes, cheese, and sour cream in a crispy shell.",
    price: "$15",
    serves: "Serves 1 people",
    isVeg: false,
    rating: 4.5,
    category: "TACO",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "6",
    name: "VEGGIE TACO",
    description:
      "Delicious vegetarian taco filled with black beans, grilled peppers, onions, fresh salsa, and guacamole.",
    price: "$14",
    serves: "Serves 1 people",
    isVeg: true,
    rating: 4.3,
    category: "TACO",
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500&auto=format&fit=crop&q=60",
  },

  // DRINKS - MARGARITAS
  {
    id: "7",
    name: "CLASSIC MARGARITA",
    description: "Tromba Tequila, orange liqueur, lime concentrate, agave.",
    price: "$21",
    serves: "Single serving",
    isVeg: true,
    rating: 4.6,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1678862656501-9bd5d0bf6de1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1287",
  },
  {
    id: "8",
    name: "SPICY MARGARITA",
    description:
      "Tromba Tequila, orange liqueur, lime concentrate, agave, Salsa Habanero.",
    price: "$22",
    serves: "Single serving",
    isVeg: true,
    rating: 4.7,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1619812787348-033587e6f8a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1287",
  },
  {
    id: "9",
    name: "SUNSET MARGARITA",
    description:
      "Tromba Tequila, orange liqueur, lime concentrate, passion fruit, pineapple, orange.",
    price: "$23",
    serves: "Single serving",
    isVeg: true,
    rating: 4.8,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1587223962930-cb7f31384c19?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "10",
    name: "MEZCAL MARGARITA",
    description:
      "Mezcal Verde Amaras, orange liqueur, lime concentrate, agave.",
    price: "$22",
    serves: "Single serving",
    isVeg: true,
    rating: 4.5,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "11",
    name: "SPICY MEZCAL MARGARITA",
    description:
      "Mezcal Verde Amaras, orange liqueur, lime concentrate, agave, Salsa Habanero.",
    price: "$23",
    serves: "Single serving",
    isVeg: true,
    rating: 4.6,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "12",
    name: "LA AMOROSA",
    description:
      "Mezcal Verde Amaras, orange liqueur, lime concentrate, agave, raspberry concentrate.",
    price: "$23",
    serves: "Single serving",
    isVeg: true,
    rating: 4.7,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=500&auto=format&fit=crop&q=60",
  },

  // DRINKS - COCKTAILS
  {
    id: "13",
    name: "AGUA LOCA TROPICAL",
    description:
      "Tequila, orange liqueur, lime, passion fruit, orange, topped with lemonade.",
    price: "$15",
    serves: "Single serving",
    isVeg: true,
    rating: 4.4,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "14",
    name: "AGUA LOCA RASPBERRY",
    description:
      "Tequila, orange liqueur, lime, raspberry concentrate, topped with lemonade.",
    price: "$15",
    serves: "Single serving",
    isVeg: true,
    rating: 4.3,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "15",
    name: "RUMCHATA",
    description: "House-made horchata with spiced rum.",
    price: "$15",
    serves: "Single serving",
    isVeg: true,
    rating: 4.5,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1481671703460-040cb8a2d909?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "16",
    name: "PALOMA",
    description:
      "Tromba Tequila, orange liqueur, grapefruit soda, and a touch of agave.",
    price: "$21",
    serves: "Single serving",
    isVeg: true,
    rating: 4.6,
    category: "Drink",
    image:
      "https://plus.unsplash.com/premium_photo-1671013031985-b6d00dadc67b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1287",
  },
  {
    id: "17",
    name: "CHARRO NEGRO",
    description:
      "Tromba Tequila, orange liqueur, agave, and Jarritos Mexican Cola.",
    price: "$21",
    serves: "Single serving",
    isVeg: true,
    rating: 4.4,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=500&auto=format&fit=crop&q=60",
  },

  // DRINKS - BEERS
  {
    id: "18",
    name: "BALTER CERVEZA",
    description: "A crisp, refreshing lager with a clean finish.",
    price: "$12",
    serves: "Single bottle",
    isVeg: true,
    rating: 4.3,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "19",
    name: "CORONA",
    description: "A light, crisp beer with a smooth, refreshing taste.",
    price: "$12",
    serves: "Single bottle",
    isVeg: true,
    rating: 4.5,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1600213903598-25be92abde40?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1287",
  },
  {
    id: "20",
    name: "PACIFICO",
    description: "A smooth, well-balanced lager with a light, crisp finish.",
    price: "$14",
    serves: "Single bottle",
    isVeg: true,
    rating: 4.4,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=500&auto=format&fit=crop&q=60",
  },

  // DRINKS - NON ALCOHOLIC
  {
    id: "21",
    name: "XPA HEAPS NORMAL",
    description: "Non-alcoholic craft beer with full flavor.",
    price: "$10",
    serves: "Single bottle",
    isVeg: true,
    rating: 4.2,
    category: "Drink",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTraJY1POjYoUkQOnt3scSbolaSu3rSlpEdtw&s",
  },
  {
    id: "22",
    name: "HORCHATA",
    description:
      "A creamy, refreshing drink made with brown rice, brown sugar, cashews, and a hint of cinnamon.",
    price: "$9",
    serves: "Single glass",
    isVeg: true,
    rating: 4.7,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=500&auto=format&fit=crop&q=60",
  },
  {
    id: "23",
    name: "MEXICAN COLA JARRITOS",
    description: "Authentic Mexican cola with real cane sugar.",
    price: "$7",
    serves: "Single bottle",
    isVeg: true,
    rating: 4.4,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1681250918425-bc984bc8c17c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1287",
  },
  {
    id: "24",
    name: "LEMON LIME AND BITTERS",
    description: "Classic refreshing lemon lime drink with bitters.",
    price: "$7",
    serves: "Single glass",
    isVeg: true,
    rating: 4.3,
    category: "Drink",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Lemon%2C_Lime_and_Bitters.jpg/960px-Lemon%2C_Lime_and_Bitters.jpg",
  },
  {
    id: "25",
    name: "LEMONADE",
    description: "Fresh house-made lemonade.",
    price: "$5",
    serves: "Single glass",
    isVeg: true,
    rating: 4.5,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1507281549113-040fcfef650e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2340",
  },
  {
    id: "26",
    name: "SPARKLING WATER",
    description: "Refreshing sparkling water.",
    price: "$4",
    serves: "Single bottle",
    isVeg: true,
    rating: 4.2,
    category: "Drink",
    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60",
  },
];

const MenuScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState("TACO");
  const [searchQuery, setSearchQuery] = useState("");
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  // Filter items based on selected category and search query
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = item.category === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (item: (typeof menuItems)[0]) => {
    if (isFavorite(item.id)) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Search Bar */}
      <View className="px-4 pt-2 pb-3">
        <View className="flex-row items-center bg-gray-100 px-3 rounded-lg h-11">
          <Ionicons name="search-outline" size={20} color="#E223BFFF" />
          <TextInput
            placeholder="Search for items..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 mx-2"
          />
        </View>
      </View>

      {/* Category Circles */}
      <View className="pb-4">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {menuCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              onPress={() => setSelectedCategory(category.name)}
              className="items-center mr-5"
            >
              {/* Circular Image Container */}
              <View
                className={`w-20 h-20 rounded-full overflow-hidden ${
                  selectedCategory === category.name
                    ? "border-4 border-[#E223BFFF]"
                    : "border-2 border-gray-200"
                }`}
                style={{
                  shadowColor:
                    selectedCategory === category.name ? "#E223BFFF" : "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: selectedCategory === category.name ? 0.4 : 0.1,
                  shadowRadius: 4,
                  elevation: selectedCategory === category.name ? 6 : 2,
                }}
              >
                <Image
                  source={{ uri: category.image }}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>

              {/* Category Name */}
              <Text
                className={`text-xs font-semibold mt-2 ${
                  selectedCategory === category.name
                    ? "text-[#E223BFFF]"
                    : "text-gray-700"
                }`}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Menu Items List */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {filteredItems.map((item) => (
          <View
            key={item.id}
            className="flex-row bg-white mx-4 mb-3 rounded-xl overflow-hidden"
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

                {/* Heart Icon - Updated to use global favorites */}
                <TouchableOpacity
                  onPress={() => toggleFavorite(item)}
                  className="p-1"
                >
                  <Ionicons
                    name={isFavorite(item.id) ? "heart" : "heart-outline"}
                    size={20}
                    color={isFavorite(item.id) ? "#E223BFFF" : "#999"}
                  />
                </TouchableOpacity>
              </View>

              {/* Veg/Non-Veg Indicator - Only show for food items */}
              {item.category !== "Drink" && (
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
              )}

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

export default MenuScreen;
