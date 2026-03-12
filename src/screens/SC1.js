import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  StatusBar
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const SC1 = () => {
  const navigation = useNavigation();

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

            <TouchableOpacity style={styles.secondaryButton}
                          onPress={() => navigation.navigate("SC2")}
>
              <Text style={styles.secondaryText}>CREATE ACCOUNT</Text>
            </TouchableOpacity>

<Text style={styles.loginText}>
  Already a member?{" "}
  <TouchableOpacity onPress={() => navigation.navigate("Login")}>
    <Text style={styles.loginLink}>Log in</Text>
  </TouchableOpacity>
</Text>
          </View>

        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  background: {
    flex: 1,
    justifyContent: "space-between"
  },

  overlay: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: wp('8%'),
    paddingVertical: hp('10%'),
    backgroundColor: "rgba(0,0,0,0.35)"
  },

  topSection: {
    alignItems: "center",
    marginTop: hp('36%')
  },

  title: {
    color: "#fff",
    fontSize: wp('6.5%'),
    letterSpacing: wp('0.8%'),
    fontWeight: "600",
    textAlign: "center"
  },

  subtitle: {
    color: "#ddd",
    fontSize: wp('3.2%'),
    marginTop: hp('1.5%'),
    letterSpacing: wp('0.8%'),
    textAlign: "center"
  },

  bottomSection: {
    width: "100%",
    alignItems: "center"
  },

  primaryButton: {
    width: "100%",
    paddingVertical: hp('2%'),
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: wp('1.5%'),
    alignItems: "center",
    marginBottom: hp('2%')
  },

  primaryText: {
    color: "#fff",
    fontSize: wp('4%'),
    letterSpacing: wp('0.5%')
  },

  secondaryButton: {
    width: "100%",
    paddingVertical: hp('2%'),
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: wp('1.5%'),
    alignItems: "center"
  },

  secondaryText: {
    color: "#fff",
    fontSize: wp('4%'),
    letterSpacing: wp('0.5%')
  },

  loginText: {
    color: "#ddd",
    marginTop: hp('2.5%'),
    fontSize: wp('3.5%')
  },

  loginLink: {
    color: "#fff",
    fontWeight: "600"
  }
});

export default SC1;