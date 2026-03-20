import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from "react-native";

import Icon from "react-native-vector-icons/Feather";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const Header = ({ navigation }) => {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.menuButton}>
            <Icon name="menu" size={24} color="#000" />
          </TouchableOpacity>

          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>URBAN</Text>
            <Text style={styles.logoAccent}>STRUCTURE</Text>
          </View>

          <View style={styles.rightIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="search" size={22} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="shopping-bag" size={22} color="#000" />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: wp("5%"),
    paddingVertical: hp("1.5%"),
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.05)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 3,
  },
  menuButton: {
    padding: wp("1%"),
  },
  logoContainer: {
    alignItems: "center",
  },
  logoText: {
    fontSize: wp("5%"),
    fontWeight: "800",
    color: "#000",
    letterSpacing: 2,
  },
  logoAccent: {
    fontSize: wp("2.5%"),
    color: "#666",
    letterSpacing: 3,
    marginTop: -2,
  },
  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("4%"),
  },
  iconButton: {
    position: "relative",
    padding: wp("1%"),
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -4,
    backgroundColor: "#b8a56a",
    borderRadius: 10,
    minWidth: wp("4.5%"),
    height: wp("4.5%"),
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: wp("2.5%"),
    fontWeight: "600",
  },
});

export default Header;