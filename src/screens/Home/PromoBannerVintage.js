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

const PromoBannerVintage = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Vintage Paper Background */}
      <View style={styles.paperTexture} />
      
      <View style={styles.content}>
        {/* Left Column */}
        <View style={styles.leftColumn}>
          {/* Vintage Stamp */}
          <View style={styles.stamp}>
            <Text style={styles.stampText}>EST. 2024</Text>
          </View>

          {/* Classic Typography */}
          <Text style={styles.smallTitle}>THE</Text>
          <Text style={styles.mainTitle}>URBAN</Text>
          <Text style={styles.mainTitle}>COLLECTION</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.description}>
            A celebration of timeless design and exceptional craftsmanship. 
            Each piece tells a story of heritage and innovation.
          </Text>

          {/* Vintage List */}
          <View style={styles.list}>
            <Text style={styles.listItem}>• Premium Materials</Text>
            <Text style={styles.listItem}>• Artisanal Finish</Text>
            <Text style={styles.listItem}>• Lifetime Guarantee</Text>
          </View>

          {/* Classic Call to Action */}
          <TouchableOpacity style={styles.vintageButton}>
            <Text style={styles.vintageButtonText}>EXPLORE HERITAGE</Text>
            <View style={styles.buttonUnderline} />
          </TouchableOpacity>
        </View>

        {/* Right Column */}
        <View style={styles.rightColumn}>
          {/* Vintage Frame */}
          <View style={styles.vintageFrame}>
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&auto=format" }}
              style={styles.frameImage}
            />
            
            {/* Corner Details */}
            <View style={[styles.frameCorner, styles.frameCornerTL]} />
            <View style={[styles.frameCorner, styles.frameCornerTR]} />
            <View style={[styles.frameCorner, styles.frameCornerBL]} />
            <View style={[styles.frameCorner, styles.frameCornerBR]} />
          </View>

          {/* Vintage Label */}
          <View style={styles.vintageLabel}>
            <Text style={styles.labelNumber}>01</Text>
            <Text style={styles.labelText}>Limited Edition</Text>
          </View>

          {/* Classic Details */}
          <View style={styles.details}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Material</Text>
              <Text style={styles.detailValue}>Japanese Denim</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Fit</Text>
              <Text style={styles.detailValue}>Classic Tailored</Text>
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
    backgroundColor: "#faf7f2",
    borderRadius: 0,
    borderWidth: 1,
    borderColor: "#e8e0d5",
    position: "relative",
  },
  paperTexture: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "transparent",
    opacity: 0.05,
  },
  content: {
    flexDirection: "row",
    padding: wp("6%"),
  },
  leftColumn: {
    flex: 1.5,
    paddingRight: wp("6%"),
  },
  rightColumn: {
    flex: 1,
  },
  stamp: {
    borderWidth: 1,
    borderColor: "#b8a56a",
    paddingHorizontal: wp("2%"),
    paddingVertical: hp("0.3%"),
    alignSelf: "flex-start",
    marginBottom: hp("2%"),
  },
  stampText: {
    color: "#b8a56a",
    fontSize: wp("2%"),
    letterSpacing: 2,
  },
  smallTitle: {
    fontSize: wp("3%"),
    color: "#999",
    letterSpacing: 3,
    marginBottom: hp("0.5%"),
  },
  mainTitle: {
    fontSize: wp("6%"),
    fontWeight: "300",
    color: "#000",
    lineHeight: wp("6.5%"),
    fontFamily: "Times New Roman",
    letterSpacing: 2,
  },
  divider: {
    width: wp("10%"),
    height: 1,
    backgroundColor: "#b8a56a",
    marginVertical: hp("2%"),
  },
  description: {
    fontSize: wp("3%"),
    color: "#666",
    lineHeight: wp("4.2%"),
    marginBottom: hp("2%"),
    fontStyle: "italic",
  },
  list: {
    marginBottom: hp("3%"),
  },
  listItem: {
    fontSize: wp("3%"),
    color: "#555",
    lineHeight: wp("4.5%"),
    fontFamily: "Times New Roman",
  },
  vintageButton: {
    alignSelf: "flex-start",
  },
  vintageButtonText: {
    fontSize: wp("2.8%"),
    color: "#000",
    letterSpacing: 2,
    fontWeight: "400",
  },
  buttonUnderline: {
    width: "100%",
    height: 1,
    backgroundColor: "#b8a56a",
    marginTop: hp("0.5%"),
  },
  vintageFrame: {
    position: "relative",
    marginBottom: hp("2%"),
    padding: wp("2%"),
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 0,
    elevation: 0,
  },
  frameImage: {
    width: "100%",
    height: hp("20%"),
  },
  frameCorner: {
    position: "absolute",
    width: wp("4%"),
    height: wp("4%"),
    borderColor: "#b8a56a",
  },
  frameCornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 1,
    borderLeftWidth: 1,
  },
  frameCornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 1,
    borderRightWidth: 1,
  },
  frameCornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
  },
  frameCornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 1,
    borderRightWidth: 1,
  },
  vintageLabel: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp("2%"),
    paddingVertical: hp("1%"),
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e8e0d5",
  },
  labelNumber: {
    fontSize: wp("4%"),
    color: "#b8a56a",
    fontWeight: "300",
    marginRight: wp("2%"),
  },
  labelText: {
    fontSize: wp("3%"),
    color: "#666",
    letterSpacing: 1,
  },
  details: {
    gap: hp("1%"),
  },
  detailItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: hp("0.5%"),
    borderBottomWidth: 1,
    borderBottomColor: "#f0e8e0",
  },
  detailLabel: {
    fontSize: wp("2.8%"),
    color: "#999",
    textTransform: "uppercase",
  },
  detailValue: {
    fontSize: wp("3%"),
    color: "#000",
    fontWeight: "400",
  },
});

export default PromoBannerVintage;