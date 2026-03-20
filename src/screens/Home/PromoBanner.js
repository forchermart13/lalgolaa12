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

const PromoBanner = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Classic Border Accent */}
      <View style={styles.borderAccent} />
      
      <View style={styles.content}>
        {/* Left Content */}
        <View style={styles.leftContent}>
          {/* Classic Badge */}
          <View style={styles.badge}>
            <Text style={styles.badgeText}>NEW ARRIVAL</Text>
          </View>

          {/* Classic Title */}
          <Text style={styles.title}>
            ENGINEERED FOR{"\n"}THE STREETS
          </Text>

          {/* Classic Description */}
          <Text style={styles.description}>
            Timehonored craftsmanship meets contemporary design. 
            Each piece is thoughtfully constructed for the modern urban lifestyle.
          </Text>

          {/* Classic Features */}
          <View style={styles.features}>
            <View style={styles.featureItem}>
              <View style={styles.featureDot} />
              <Text style={styles.featureText}>Premium Italian Wool</Text>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureDot} />
              <Text style={styles.featureText}>Hand-finished Details</Text>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureDot} />
              <Text style={styles.featureText}>Made in Portugal</Text>
            </View>
          </View>

          {/* Classic Button */}
          <TouchableOpacity 
            style={styles.button}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>DISCOVER THE COLLECTION</Text>
            <View style={styles.buttonIcon}>
              <Icon name="arrow-right" size={16} color="#fff" />
            </View>
          </TouchableOpacity>

          {/* Classic Testimonial */}
          <View style={styles.testimonial}>
            <View style={styles.quoteMarks}>"</View>
            <Text style={styles.testimonialText}>
              The attention to detail is remarkable. A true masterpiece of urban fashion.
            </Text>
            <Text style={styles.testimonialAuthor}>— GQ Magazine</Text>
          </View>
        </View>

        {/* Right Content - Classic Image Treatment */}
        <View style={styles.rightContent}>
          <View style={styles.imageFrame}>
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&auto=format" }}
              style={styles.promoImage}
              resizeMode="cover"
            />
            
            {/* Classic Corner Accents */}
            <View style={[styles.cornerAccent, styles.topLeft]} />
            <View style={[styles.cornerAccent, styles.topRight]} />
            <View style={[styles.cornerAccent, styles.bottomLeft]} />
            <View style={[styles.cornerAccent, styles.bottomRight]} />
          </View>

          {/* Classic Price Tag */}
          <View style={styles.priceTag}>
            <Text style={styles.priceLabel}>Starting from</Text>
            <Text style={styles.priceValue}>$299</Text>
          </View>

          {/* Classic Color Options */}
          <View style={styles.colorSection}>
            <Text style={styles.colorLabel}>Available in</Text>
            <View style={styles.colorOptions}>
              <View style={[styles.colorDot, styles.colorBlack]} />
              <View style={[styles.colorDot, styles.colorCharcoal]} />
              <View style={[styles.colorDot, styles.colorBrown]} />
              <View style={[styles.colorDot, styles.colorNavy]} />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: hp("3%"),
    marginHorizontal: wp("4%"),
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e5e5e5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    position: "relative",
  },
  borderAccent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: "#b8a56a",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  content: {
    flexDirection: "row",
    padding: wp("6%"),
  },
  leftContent: {
    flex: 1.5,
    paddingRight: wp("6%"),
  },
  rightContent: {
    flex: 1,
    position: "relative",
  },
  
  // Left Content Styles
  badge: {
    backgroundColor: "#fff",
    paddingHorizontal: wp("3%"),
    paddingVertical: hp("0.4%"),
    borderRadius: 2,
    alignSelf: "flex-start",
    marginBottom: hp("2%"),
    borderWidth: 1,
    borderColor: "#b8a56a",
  },
  badgeText: {
    color: "#b8a56a",
    fontSize: wp("2.5%"),
    fontWeight: "500",
    letterSpacing: 2,
  },
  title: {
    fontSize: wp("5%"),
    fontWeight: "400",
    color: "#000",
    lineHeight: wp("6%"),
    marginBottom: hp("1.5%"),
    fontFamily: "Times New Roman",
    letterSpacing: 0.5,
  },
  description: {
    fontSize: wp("3.2%"),
    color: "#666",
    lineHeight: wp("4.5%"),
    marginBottom: hp("2%"),
    fontStyle: "italic",
  },
  features: {
    marginBottom: hp("2.5%"),
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: hp("2%"),
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp("1%"),
  },
  featureDot: {
    width: wp("1%"),
    height: wp("1%"),
    borderRadius: wp("0.5%"),
    backgroundColor: "#b8a56a",
    marginRight: wp("2%"),
  },
  featureText: {
    fontSize: wp("3%"),
    color: "#444",
    fontWeight: "400",
    letterSpacing: 0.3,
  },
  button: {
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: hp("1.2%"),
    paddingHorizontal: wp("4%"),
    marginBottom: hp("3%"),
    alignSelf: "flex-start",
    minWidth: wp("35%"),
  },
  buttonText: {
    color: "#fff",
    fontSize: wp("2.8%"),
    fontWeight: "500",
    letterSpacing: 1.5,
  },
  buttonIcon: {
    marginLeft: wp("2%"),
  },
  testimonial: {
    borderLeftWidth: 2,
    borderLeftColor: "#b8a56a",
    paddingLeft: wp("3%"),
  },
  quoteMarks: {
    fontSize: wp("6%"),
    color: "#b8a56a",
    fontFamily: "Times New Roman",
    lineHeight: wp("5%"),
    marginBottom: -5,
  },
  testimonialText: {
    fontSize: wp("3%"),
    color: "#555",
    lineHeight: wp("4%"),
    fontStyle: "italic",
    marginBottom: hp("0.5%"),
  },
  testimonialAuthor: {
    fontSize: wp("2.5%"),
    color: "#999",
    fontWeight: "300",
  },

  // Right Content Styles
  imageFrame: {
    position: "relative",
    marginBottom: hp("2%"),
  },
  promoImage: {
    width: "100%",
    height: hp("22%"),
    borderWidth: 1,
    borderColor: "#e5e5e5",
  },
  cornerAccent: {
    position: "absolute",
    width: wp("3%"),
    height: wp("3%"),
    borderColor: "#b8a56a",
  },
  topLeft: {
    top: -1,
    left: -1,
    borderTopWidth: 2,
    borderLeftWidth: 2,
  },
  topRight: {
    top: -1,
    right: -1,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },
  bottomLeft: {
    bottom: -1,
    left: -1,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
  },
  bottomRight: {
    bottom: -1,
    right: -1,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },
  priceTag: {
    backgroundColor: "#fafafa",
    padding: wp("3%"),
    borderWidth: 1,
    borderColor: "#e5e5e5",
    marginBottom: hp("1.5%"),
  },
  priceLabel: {
    fontSize: wp("2.5%"),
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  priceValue: {
    fontSize: wp("5%"),
    color: "#000",
    fontWeight: "300",
    fontFamily: "Times New Roman",
  },
  colorSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: hp("1.5%"),
  },
  colorLabel: {
    fontSize: wp("2.5%"),
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  colorOptions: {
    flexDirection: "row",
    gap: wp("1.5%"),
  },
  colorDot: {
    width: wp("3.5%"),
    height: wp("3.5%"),
    borderRadius: wp("1.75%"),
    borderWidth: 1,
    borderColor: "#ddd",
  },
  colorBlack: {
    backgroundColor: "#000",
  },
  colorCharcoal: {
    backgroundColor: "#4a4a4a",
  },
  colorBrown: {
    backgroundColor: "#8b4513",
  },
  colorNavy: {
    backgroundColor: "#2f4f4f",
  },
});

export default PromoBanner;