import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const products = [
  {
    id: 1,
    name: "Bomber Jacket",
    price: "₹4,299",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Utility Joggers",
    price: "₹2,799",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&auto=format",
    rating: 4.3,
  },
  {
    id: 3,
    name: "Oversized Tee",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Cargo Pants",
    price: "₹3,499",
    image: "https://images.unsplash.com/photo-1504257432389-52343af06ae9?w=400&auto=format",
    rating: 4.4,
  },
  {
    id: 5,
    name: "Denim Jacket",
    price: "₹5,299",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&auto=format",
    rating: 4.6,
  },
  {
    id: 6,
    name: "Sneakers",
    price: "₹6,999",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&auto=format",
    rating: 4.8,
  }
];

const FeaturedColGrid = () => {
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (productId) => {
    setFavorites(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.9}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: item.image }} style={styles.image} />
        
        <TouchableOpacity 
          style={styles.favButton}
          onPress={() => toggleFavorite(item.id)}
        >
          <Icon 
            name={favorites[item.id] ? "heart" : "heart"} 
            size={16} 
            color={favorites[item.id] ? "#ff4444" : "#fff"} 
          />
        </TouchableOpacity>

        <View style={styles.ratingBadge}>
          <Icon name="star" size={10} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
        
        <TouchableOpacity style={styles.cartButton}>
          <Icon name="shopping-bag" size={12} color="#fff" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>FEATURED</Text>
          <Text style={styles.subtitle}>Editor's pick</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.link}>View All →</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: hp("2%"),
    paddingHorizontal: wp("4%"),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp("2%"),
    paddingHorizontal: wp("1%"),
  },
  title: {
    fontSize: wp("5%"),
    fontWeight: "700",
    color: "#000",
  },
  subtitle: {
    fontSize: wp("3.2%"),
    color: "#888",
    marginTop: 2,
  },
  link: {
    fontSize: wp("3.5%"),
    color: "#000",
    fontWeight: "500",
  },
  row: {
    justifyContent: "space-between",
    marginBottom: hp("2%"),
  },
  card: {
    width: wp("44%"),
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  imageWrapper: {
    position: "relative",
    height: hp("16%"),
    backgroundColor: "#f5f5f5",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  favButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.2)",
    padding: 6,
    borderRadius: 12,
  },
  ratingBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 2,
  },
  ratingText: {
    color: "#fff",
    fontSize: wp("2.5%"),
    fontWeight: "600",
  },
  details: {
    padding: wp("3%"),
    position: "relative",
  },
  name: {
    fontSize: wp("3.5%"),
    fontWeight: "500",
    color: "#333",
    marginBottom: 2,
  },
  price: {
    fontSize: wp("3.8%"),
    fontWeight: "700",
    color: "#000",
  },
  cartButton: {
    position: "absolute",
    bottom: wp("3%"),
    right: wp("3%"),
    backgroundColor: "#000",
    padding: 6,
    borderRadius: 8,
  },
});

export default FeaturedColGrid;