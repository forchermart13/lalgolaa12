import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const TopBannerMinimal = () => {
  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Image
        source={{ 
          uri: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format" 
        }}
        style={styles.heroImage}
        resizeMode="cover"
      />
      
      {/* Simple Gradient Overlay */}
      <View style={styles.overlay} />

      {/* Content */}
      <View style={styles.content}>
        {/* Small Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>NEW DROP</Text>
        </View>

        {/* Main Title */}
        <Text style={styles.title}>
          URBAN{"\n"}STRUCTURE
        </Text>
        
        {/* Description */}
        <Text style={styles.description}>
          Premium streetwear collection
        </Text>

        {/* Button Group */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity 
            style={styles.primaryButton}
            activeOpacity={0.9}
          >
            <Text style={styles.primaryButtonText}>SHOP NOW</Text>
            <Icon name="arrow-right" size={16} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton}
            activeOpacity={0.9}
          >
            <Icon name="play" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: hp("55%"),
    width: "100%",
    position: "relative",
    marginBottom: hp("2%"),
  },
  heroImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  content: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: wp("6%"),
    paddingBottom: hp("5%"),
  },
  badge: {
    backgroundColor: "#fff",
    paddingHorizontal: wp("3%"),
    paddingVertical: hp("0.4%"),
    borderRadius: 4,
    alignSelf: "flex-start",
    marginBottom: hp("2%"),
  },
  badgeText: {
    color: "#000",
    fontSize: wp("2.8%"),
    fontWeight: "700",
    letterSpacing: 1,
  },
  title: {
    fontSize: wp("11%"),
    fontWeight: "800",
    color: "#fff",
    lineHeight: wp("12%"),
    marginBottom: hp("1%"),
    letterSpacing: -0.5,
  },
  description: {
    fontSize: wp("4%"),
    color: "rgba(255,255,255,0.9)",
    marginBottom: hp("3%"),
    fontWeight: "400",
  },
  buttonGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("3%"),
  },
  primaryButton: {
    backgroundColor: "#000",
    paddingVertical: hp("1.5%"),
    paddingHorizontal: wp("6%"),
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: wp("2%"),
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: wp("3.5%"),
    letterSpacing: 1,
  },
  secondaryButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: hp("1.5%"),
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
});

export default TopBannerMinimal;