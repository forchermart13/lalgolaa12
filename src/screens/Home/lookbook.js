import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const { width } = Dimensions.get('window');

const lookbookItems = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format",
    title: "URBAN EXPLORER",
    subtitle: "City lights, street vibes",
    season: "SS 2026",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format",
    title: "MONOCHROME",
    subtitle: "Black & white elegance",
    season: "FW 2026",
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&auto=format",
    title: "STREET WEAR",
    subtitle: "Bold. Raw. Authentic.",
    season: "PRE-FALL",
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&auto=format",
    title: "MINIMALIST",
    subtitle: "Less is more",
    season: "SPRING",
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&auto=format",
    title: "VINTAGE COLLECTION",
    subtitle: "Timeless classics",
    season: "HERITAGE",
    sizes: ["S", "M", "L", "XL"]
  }
];

const Lookbook = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSizes, setSelectedSizes] = useState({});
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50
  };

  const scrollToIndex = (index) => {
    flatListRef.current?.scrollToIndex({
      index,
      animated: true
    });
  };

  const toggleSize = (itemId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [itemId]: prev[itemId] === size ? null : size
    }));
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.slideContainer}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
      />
      
      {/* Gradient Overlay */}
      <View style={styles.gradientOverlay} />
      
      {/* Content Overlay */}
      <View style={styles.overlay}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View style={styles.seasonBadge}>
            <Text style={styles.seasonText}>{item.season}</Text>
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
          
          {/* Size Selector */}
          <View style={styles.sizeContainer}>
            <Text style={styles.sizeLabel}>SELECT SIZE</Text>
            <View style={styles.sizeGrid}>
              {item.sizes.map((size, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.sizeButton,
                    selectedSizes[item.id] === size && styles.sizeButtonActive
                  ]}
                  onPress={() => toggleSize(item.id, size)}
                >
                  <Text
                    style={[
                      styles.sizeText,
                      selectedSizes[item.id] === size && styles.sizeTextActive
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* Slide Number */}
      <View style={styles.slideNumber}>
        <Text style={styles.slideNumberText}>
          {String(index + 1).padStart(2, '0')}
        </Text>
        <View style={styles.slideNumberLine} />
        <Text style={styles.slideTotalText}>
          {String(lookbookItems.length).padStart(2, '0')}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>LOOKBOOK</Text>
          <Text style={styles.headerSubtitle}>2026 Collection</Text>
        </View>
        
        <TouchableOpacity style={styles.headerButton}>
          <Icon name="grid" size={18} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Image Slider */}
      <FlatList
        ref={flatListRef}
        data={lookbookItems}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        decelerationRate="fast"
        snapToInterval={width}
        snapToAlignment="center"
      />

      {/* Custom Pagination */}
      <View style={styles.paginationContainer}>
        <View style={styles.pagination}>
          {lookbookItems.map((_, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => scrollToIndex(index)}
              style={[
                styles.paginationDot,
                index === activeIndex && styles.paginationDotActive
              ]}
            >
              {index === activeIndex && (
                <View style={styles.paginationDotInner} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Navigation Arrows */}
        <View style={styles.navigationArrows}>
          <TouchableOpacity 
            style={[
              styles.navArrow,
              activeIndex === 0 && styles.navArrowDisabled
            ]}
            onPress={() => activeIndex > 0 && scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
          >
            <Icon 
              name="chevron-left" 
              size={18} 
              color={activeIndex === 0 ? "#ccc" : "#000"} 
            />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.navArrow,
              activeIndex === lookbookItems.length - 1 && styles.navArrowDisabled
            ]}
            onPress={() => activeIndex < lookbookItems.length - 1 && scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === lookbookItems.length - 1}
          >
            <Icon 
              name="chevron-right" 
              size={18} 
              color={activeIndex === lookbookItems.length - 1 ? "#ccc" : "#000"} 
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Size Guide Footer */}
<View style={styles.sizeGuideFooter}>
  <Icon name="heart" size={14} color="red" />
  <Text style={styles.sizeGuideText}>Dil Se Shoping Karo</Text>
</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: hp("2%"),
    backgroundColor: "#fff",
    borderRadius: 30,
    marginHorizontal: wp("4%"),
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp("5%"),
    paddingVertical: hp("2%"),
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  headerTitle: {
    fontSize: wp("5%"),
    fontWeight: "700",
    color: "#000",
    letterSpacing: 2,
  },
  headerSubtitle: {
    fontSize: wp("3%"),
    color: "#888",
    marginTop: hp("0.2%"),
  },
  headerButton: {
    backgroundColor: "#f5f5f5",
    width: wp("8%"),
    height: wp("8%"),
    borderRadius: wp("4%"),
    justifyContent: "center",
    alignItems: "center",
  },
  slideContainer: {
    width: width,
    height: hp("50%"),
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  gradientOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: wp("5%"),
    justifyContent: "space-between",
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  seasonBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: wp("3%"),
    paddingVertical: hp("0.5%"),
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  seasonText: {
    color: "#fff",
    fontSize: wp("2.5%"),
    fontWeight: "600",
    letterSpacing: 1,
  },
  mainContent: {
    marginBottom: hp("3%"),
  },
  title: {
    color: "#fff",
    fontSize: wp("7%"),
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: hp("0.5%"),
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: wp("4%"),
    fontWeight: "400",
    marginBottom: hp("1.5%"),
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  sizeContainer: {
    marginTop: hp("1%"),
  },
  sizeLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: wp("2.5%"),
    fontWeight: "500",
    letterSpacing: 1,
    marginBottom: hp("1%"),
  },
  sizeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: wp("2%"),
  },
  sizeButton: {
    minWidth: wp("8%"),
    height: wp("8%"),
    borderRadius: wp("4%"),
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: wp("2%"),
  },
  sizeButtonActive: {
    backgroundColor: "#b8a56a",
    borderColor: "#b8a56a",
  },
  sizeText: {
    color: "#fff",
    fontSize: wp("2.8%"),
    fontWeight: "500",
  },
  sizeTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
  slideNumber: {
    position: "absolute",
    top: hp("4%"),
    right: wp("5%"),
    flexDirection: "row",
    alignItems: "center",
    gap: wp("1%"),
  },
  slideNumberText: {
    color: "#fff",
    fontSize: wp("4%"),
    fontWeight: "700",
  },
  slideNumberLine: {
    width: wp("3%"),
    height: 2,
    backgroundColor: "rgba(255,255,255,0.5)",
  },
  slideTotalText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: wp("3%"),
    fontWeight: "500",
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp("5%"),
    paddingVertical: hp("2%"),
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  pagination: {
    flexDirection: "row",
    gap: wp("2%"),
  },
  paginationDot: {
    width: wp("2.5%"),
    height: wp("2.5%"),
    borderRadius: wp("1.25%"),
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },
  paginationDotActive: {
    backgroundColor: "#b8a56a",
  },
  paginationDotInner: {
    width: wp("1%"),
    height: wp("1%"),
    borderRadius: wp("0.5%"),
    backgroundColor: "#fff",
  },
  navigationArrows: {
    flexDirection: "row",
    gap: wp("2%"),
  },
  navArrow: {
    width: wp("7%"),
    height: wp("7%"),
    borderRadius: wp("3.5%"),
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  navArrowDisabled: {
    backgroundColor: "#fafafa",
  },
  sizeGuideFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: wp("1.5%"),
    paddingVertical: hp("1.5%"),
    backgroundColor: "#fafafa",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  sizeGuideText: {
    fontSize: wp("2.5%"),
    color: "#666",
    fontWeight: "500",
  },
});

export default Lookbook;