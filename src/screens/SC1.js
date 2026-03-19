import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  Animated,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

// --- CUSTOM SNAKE LOADER COMPONENT ---
const SnakeLoader = () => {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = (dot, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, {
            toValue: -15,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    animate(dot1, 0);
    animate(dot2, 200);
    animate(dot3, 400);
  }, []);

  return (
    <View style={styles.snakeContainer}>
      <Animated.View style={[styles.dot, { backgroundColor: '#4285F4', transform: [{ translateY: dot1 }] }]} />
      <Animated.View style={[styles.dot, { backgroundColor: '#EA4335', transform: [{ translateY: dot2 }] }]} />
      <Animated.View style={[styles.dot, { backgroundColor: '#FBBC05', transform: [{ translateY: dot3 }] }]} />
      <View style={styles.dotShadow} />
    </View>
  );
};

const SC1 = () => {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        // Delay a bit so the animation is visible
        setTimeout(() => {
          navigation.replace("Home");
        }, 1500);
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      console.log("Error:", error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingScreen}>
        <StatusBar barStyle="dark-content" />
        <SnakeLoader />
        <Text style={styles.loadingText}>STAY STYLISH...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require("../images/login.png")}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.topSection}>
            <Text style={styles.title}>A CLOTHING STUDIO</Text>
            <Text style={styles.subtitle}>STRUCTURED FOR PRESENCE</Text>
          </View>

          <View style={styles.bottomSection}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("Home")}
            >
              <Text style={styles.primaryText}>ENTER STORE</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate("SC2")}
            >
              <Text style={styles.secondaryText}>CREATE ACCOUNT</Text>
            </TouchableOpacity>

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>Already a member? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.loginLink}>Log in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default SC1;

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  // Snake Loader Styles
  loadingScreen: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  snakeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 40,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 4,
  },
  loadingText: {
    marginTop: 30,
    fontSize: wp("3.5%"),
    color: "#888",
    letterSpacing: 2,
    fontWeight: "500"
  },

  // Main UI Styles
  background: { flex: 1 },
  overlay: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: wp("8%"),
    paddingVertical: hp("10%"),
    backgroundColor: "rgba(0,0,0,0.4)"
  },
  topSection: { alignItems: "center", marginTop: hp("36%") },
  title: {
    color: "#fff",
    fontSize: wp("6.5%"),
    letterSpacing: wp("0.8%"),
    fontWeight: "600",
    textAlign: "center"
  },
  subtitle: {
    color: "#ddd",
    fontSize: wp("3.2%"),
    marginTop: hp("1.5%"),
    textAlign: "center"
  },
  bottomSection: { width: "100%", alignItems: "center" },
  primaryButton: {
    width: "100%",
    paddingVertical: hp("2%"),
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: wp("1.5%"),
    alignItems: "center",
    marginBottom: hp("2%")
  },
  primaryText: { color: "#fff", fontSize: wp("4%") },
  secondaryButton: {
    width: "100%",
    paddingVertical: hp("2%"),
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: wp("1.5%"),
    alignItems: "center"
  },
  secondaryText: { color: "#fff", fontSize: wp("4%") },
  loginRow: { flexDirection: "row", marginTop: hp("2.5%") },
  loginText: { color: "#ddd", fontSize: wp("3.5%") },
  loginLink: { color: "#fff", fontWeight: "600", fontSize: wp("3.5%") }
});