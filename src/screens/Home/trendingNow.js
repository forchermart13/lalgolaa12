import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const { width } = Dimensions.get('window');

const trendingItems = [
  {
    id: 1,
    name: "Oversized Denim Jacket",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&auto=format",
    tag: "HOT"
  },
  {
    id: 2,
    name: "Cargo Pants",
    image: "https://images.unsplash.com/photo-1504257432389-52343af06ae9?w=400&auto=format",
    tag: "NEW"
  },
  {
    id: 3,
    name: "Vintage Sneakers",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&auto=format",
    tag: "TRENDING"
  }
];

const TrendingNow = () => {
  return (
    <View style={styles.wrapper}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>TRENDING NOW</Text>
          <Text style={styles.subtitle}>Most wanted this week</Text>
        </View>
        
        <TouchableOpacity style={styles.seeAllButton}>
          <Text style={styles.seeAllText}>See All</Text>
          <Icon name="arrow-right" size={14} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.container}>
        {/* Big Image - Left */}
        <TouchableOpacity style={styles.bigCard} activeOpacity={0.9}>
          <Image
            source={{ uri: trendingItems[0].image }}
            style={styles.bigImage}
            resizeMode="cover"
          />
          
          {/* Gradient Overlay */}
          <View style={styles.imageOverlay} />
          
          {/* Content Overlay */}
          <View style={styles.bigContent}>
            <View style={styles.tagBadge}>
              <Text style={styles.tagText}>{trendingItems[0].tag}</Text>
            </View>
            
            <Text style={styles.bigTitle}>{trendingItems[0].name}</Text>
            
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Icon name="eye" size={12} color="#fff" />
                <Text style={styles.statText}>2.5k</Text>
              </View>
              <View style={styles.stat}>
                <Icon name="heart" size={12} color="#fff" />
                <Text style={styles.statText}>1.2k</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* Small Images - Right */}
        <View style={styles.rightColumn}>
          {trendingItems.slice(1).map((item, index) => (
            <TouchableOpacity 
              key={item.id} 
              style={[styles.smallCard, index === 0 && styles.smallCardTop]}
              activeOpacity={0.9}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.smallImage}
                resizeMode="cover"
              />
              
              {/* Gradient Overlay */}
              <View style={styles.smallOverlay} />
              
              {/* Content Overlay */}
              <View style={styles.smallContent}>
                <View style={[styles.tagBadge, styles.smallTag]}>
                  <Text style={[styles.tagText, styles.smallTagText]}>{item.tag}</Text>
                </View>
                
                <Text style={styles.smallTitle} numberOfLines={1}>
                  {item.name}
                </Text>
                
                <View style={styles.smallStats}>
                  <Icon name="heart" size={10} color="#fff" />
                  <Text style={styles.smallStatText}>456</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Trending Tags */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.tagsContainer}
        contentContainerStyle={styles.tagsContent}
      >
        {[ '#Vintage', '#LimitedEdition', '#NewArrival', '#Sale'].map((tag, index) => (
          <TouchableOpacity key={index} style={styles.tagChip}>
            <Text style={styles.chipText}>{tag}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

// Add ScrollView import
import { ScrollView } from "react-native";

const styles = StyleSheet.create({
  wrapper: {
    marginTop: hp("2%"),
    backgroundColor: "#fff",
    paddingVertical: hp("2%"),
    borderRadius: 30,
    marginHorizontal: wp("4%"),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp("5%"),
    marginBottom: hp("2%"),
  },
  title: {
    fontSize: wp("5%"),
    fontWeight: "700",
    color: "#000",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: wp("3.2%"),
    color: "#888",
    marginTop: hp("0.3%"),
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingVertical: hp("0.6%"),
    paddingHorizontal: wp("3%"),
    borderRadius: 15,
    gap: wp("1%"),
  },
  seeAllText: {
    fontSize: wp("3%"),
    fontWeight: "600",
    color: "#666",
  },
  container: {
    flexDirection: "row",
    paddingHorizontal: wp("4%"),
    gap: wp("3%"),
  },
  
  // Big Card Styles
  bigCard: {
    width: wp("45%"),
    height: hp("32%"),
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  bigImage: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  bigContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: wp("4%"),
  },
  tagBadge: {
    backgroundColor: "#b8a56a",
    paddingHorizontal: wp("2%"),
    paddingVertical: hp("0.3%"),
    borderRadius: 4,
    alignSelf: "flex-start",
    marginBottom: hp("1%"),
  },
  tagText: {
    color: "#fff",
    fontSize: wp("2.5%"),
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  bigTitle: {
    color: "#fff",
    fontSize: wp("4%"),
    fontWeight: "600",
    marginBottom: hp("1%"),
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  statsRow: {
    flexDirection: "row",
    gap: wp("3%"),
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("1%"),
  },
  statText: {
    color: "#fff",
    fontSize: wp("2.5%"),
    fontWeight: "500",
  },

  // Small Cards Styles
  rightColumn: {
    width: wp("35%"),
    gap: hp("1%"),
  },
  smallCard: {
    width: "100%",
    height: hp("15.5%"),
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  smallCardTop: {
    marginBottom: 0,
  },
  smallImage: {
    width: "100%",
    height: "100%",
  },
  smallOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  smallContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: wp("2.5%"),
  },
  smallTag: {
    paddingHorizontal: wp("1.5%"),
    paddingVertical: hp("0.2%"),
    marginBottom: hp("0.3%"),
  },
  smallTagText: {
    fontSize: wp("2%"),
  },
  smallTitle: {
    color: "#fff",
    fontSize: wp("3%"),
    fontWeight: "500",
    marginBottom: hp("0.3%"),
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  smallStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("1%"),
  },
  smallStatText: {
    color: "#fff",
    fontSize: wp("2%"),
    fontWeight: "500",
  },

  // Tags Section
  tagsContainer: {
    marginTop: hp("2%"),
  },
  tagsContent: {
    paddingHorizontal: wp("4%"),
    gap: wp("2%"),
    padding: hp("0.5%")
  },
  tagChip: {
    backgroundColor: "#f5f5f5",
    paddingVertical: hp("0.6%"),
    paddingHorizontal: wp("3%"),
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#eee",
        padding: hp("0.5%")

  },
  chipText: {
    fontSize: wp("3%"),
    color: "#666",
    fontWeight: "500",
  },
});

export default TrendingNow;