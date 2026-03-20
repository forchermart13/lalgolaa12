import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Animated
} from "react-native";

import Icon from "react-native-vector-icons/Feather";
import LinearGradient from "react-native-linear-gradient";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const products = [
  {
    id: 1,
    name: "Bomber Jacket",
    price: "₹4,299",
    originalPrice: "₹5,999",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format",
    rating: 4.5,
    reviews: 128,
    isNew: true,
    discount: "28% OFF"
  },
  {
    id: 2,
    name: "Utility Joggers",
    price: "₹2,799",
    originalPrice: "₹3,999",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&auto=format",
    rating: 4.3,
    reviews: 89,
    isNew: false,
    discount: "30% OFF"
  },
  {
    id: 3,
    name: "Oversized Tee",
    price: "₹1,899",
    originalPrice: "₹2,499",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&auto=format",
    rating: 4.7,
    reviews: 256,
    isNew: true,
    discount: "24% OFF"
  },
  {
    id: 4,
    name: "Cargo Pants",
    price: "₹3,499",
    originalPrice: "₹4,999",
    image: "https://images.unsplash.com/photo-1504257432389-52343af06ae9?w=400&auto=format",
    rating: 4.4,
    reviews: 167,
    isNew: false,
    discount: "30% OFF"
  }
];

const FeaturedProducts = ({ navigation }) => {
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (productId) => {
    setFavorites(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const renderProduct = ({ item, index }) => (
    <TouchableOpacity 
      style={styles.productCard}
      activeOpacity={0.9}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.productImage}
          resizeMode="cover"
        />
        
        {item.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>NEW</Text>
          </View>
        )}

        {item.discount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{item.discount}</Text>
          </View>
        )}

        <TouchableOpacity 
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(item.id)}
        >
          <Icon 
            name={favorites[item.id] ? "heart" : "heart"} 
            size={20} 
            color={favorites[item.id] ? "#ff4444" : "#fff"} 
            solid={favorites[item.id]}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        
        <View style={styles.ratingContainer}>
          <Icon name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
          <Text style={styles.reviewText}>({item.reviews})</Text>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>{item.price}</Text>
          <Text style={styles.originalPrice}>{item.originalPrice}</Text>
        </View>

        <TouchableOpacity style={styles.addToCartButton}>
          <Icon name="shopping-bag" size={16} color="#fff" />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.sectionTitle}>FEATURED</Text>
          <Text style={styles.sectionSubtitle}>Most Popular This Week</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.seeAllButton}
          onPress={() => navigation.navigate('AllProducts')}
        >
          <Text style={styles.seeAllText}>See All</Text>
          <Icon name="arrow-right" size={16} color="#000" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={item => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.productsList}
        snapToInterval={wp("70%") + wp("4%")}
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: hp("2%"),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp("5%"),
    marginBottom: hp("2%"),
  },
  sectionTitle: {
    fontSize: wp("5%"),
    fontWeight: "700",
    color: "#000",
    letterSpacing: 1,
  },
  sectionSubtitle: {
    fontSize: wp("3.5%"),
    color: "#666",
    marginTop: hp("0.5%"),
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    paddingVertical: hp("0.8%"),
    paddingHorizontal: wp("4%"),
    borderRadius: 20,
  },
  seeAllText: {
    fontSize: wp("3.5%"),
    fontWeight: "600",
    marginRight: wp("1%"),
    color: "#000",
  },
  productsList: {
    paddingHorizontal: wp("4%"),
    gap: wp("4%"),
  },
  productCard: {
    width: wp("70%"),
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  imageContainer: {
    position: "relative",
    height: hp("25%"),
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  newBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "#000",
    paddingHorizontal: wp("3%"),
    paddingVertical: hp("0.4%"),
    borderRadius: 12,
  },
  newBadgeText: {
    color: "#fff",
    fontSize: wp("3%"),
    fontWeight: "600",
  },
  discountBadge: {
    position: "absolute",
    bottom: 12,
    left: 12,
    backgroundColor: "#ff4444",
    paddingHorizontal: wp("2.5%"),
    paddingVertical: hp("0.3%"),
    borderRadius: 10,
  },
  discountText: {
    color: "#fff",
    fontSize: wp("2.5%"),
    fontWeight: "600",
  },
  favoriteButton: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: wp("2.5%"),
    borderRadius: 20,
    backdropFilter: "blur(5px)",
  },
  productInfo: {
    padding: wp("4%"),
  },
  productName: {
    fontSize: wp("4.5%"),
    fontWeight: "600",
    color: "#000",
    marginBottom: hp("0.5%"),
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp("1%"),
  },
  ratingText: {
    fontSize: wp("3.2%"),
    fontWeight: "600",
    color: "#000",
    marginLeft: wp("1%"),
    marginRight: wp("0.5%"),
  },
  reviewText: {
    fontSize: wp("3%"),
    color: "#666",
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp("1.5%"),
  },
  price: {
    fontSize: wp("4.5%"),
    fontWeight: "700",
    color: "#000",
    marginRight: wp("2%"),
  },
  originalPrice: {
    fontSize: wp("3.5%"),
    color: "#999",
    textDecorationLine: "line-through",
  },
  addToCartButton: {
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: hp("1.2%"),
    borderRadius: 12,
    gap: wp("2%"),
  },
  addToCartText: {
    color: "#fff",
    fontSize: wp("3.5%"),
    fontWeight: "600",
  },
});

export default FeaturedProducts;