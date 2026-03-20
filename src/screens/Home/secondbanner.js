import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const SecondBanner = () => {
  return (
    <View style={styles.promo}>

      <View style={styles.promoText}>
        <Text style={styles.newDrop}>NEW DROP 01</Text>

        <Text style={styles.promoTitle}>
          ENGINEERED FOR{"\n"}THE STREETS
        </Text>

        <Text style={styles.promoDesc}>
          Functional styles for urban essentials
        </Text>

        <TouchableOpacity style={styles.shopBtn}>
          <Text style={styles.shopText}>SHOP NEW DROP</Text>
        </TouchableOpacity>
      </View>

      <Image
        source={{ uri: "https://images.unsplash.com/photo-1771095436222-e20a8737fcd1?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }}
        style={styles.promoImage}
      />

    </View>
  );
};

export default SecondBanner;

const styles = StyleSheet.create({
  promo: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginTop: hp("3%"),
    padding: wp("5%")
  },

  promoText: {
    flex: 1,
    justifyContent: "center"
  },

  promoImage: {
    width: wp("35%"),
    height: hp("22%"),
    borderRadius: 10
  },

  newDrop: {
    color: "#b8a56a",
    marginBottom: hp("1%")
  },

  promoTitle: {
    fontSize: wp("6%"),
    fontWeight: "600"
  },

  promoDesc: {
    marginVertical: hp("1%"),
    color: "#555"
  },

  shopBtn: {
    marginTop: hp("2%"),
    backgroundColor: "#222",
    paddingVertical: hp("1.2%"),
    paddingHorizontal: wp("6%"),
    borderRadius: 6,
    alignSelf: "flex-start"
  },

  shopText: {
    color: "#fff",
    letterSpacing: 1
  }
});