import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView
} from "react-native";

import Icon from "react-native-vector-icons/Feather";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const SC3 = () => {

  const [hidePass, setHidePass] = useState(true);
  const [hideConfirm, setHideConfirm] = useState(true);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* IMAGE HEADER - SIRF HEAD DIKHEGA */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../images/register.png")}
            style={styles.headerImage}
          />
        </View>

        {/* CARD */}
        <View style={styles.card}>

          <Text style={styles.brand}>
            A CLOTHING STUDIO
          </Text>

          <Text style={styles.title}>
            Create an account
          </Text>

          {/* FULL NAME */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Full Name"
              placeholderTextColor="#666"
              style={styles.input}
            />
          </View>

          {/* EMAIL */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Email Address"
              placeholderTextColor="#666"
              style={styles.input}
            />
            <Icon name="mail" size={20} color="#777"/>
          </View>

          {/* PASSWORD */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Password"
              secureTextEntry={hidePass}
              placeholderTextColor="#666"
              style={styles.input}
            />
            <TouchableOpacity onPress={() => setHidePass(!hidePass)}>
              <Icon
                name={hidePass ? "eye-off" : "eye"}
                size={20}
                color="#777"
              />
            </TouchableOpacity>
          </View>

          {/* CONFIRM PASSWORD */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Confirm Password"
              secureTextEntry={hideConfirm}
              placeholderTextColor="#666"
              style={styles.input}
            />
            <TouchableOpacity onPress={() => setHideConfirm(!hideConfirm)}>
              <Icon
                name={hideConfirm ? "eye-off" : "eye"}
                size={20}
                color="#777"
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.terms}>
            By signing up, you agree to our Terms of Service and Privacy Policy.
          </Text>

          {/* SIGN UP */}
          <TouchableOpacity style={styles.signupBtn}>
            <Text style={styles.signupText}>
              SIGN UP
            </Text>
          </TouchableOpacity>

          {/* <Text style={styles.bottomText}>
            Already have an account? <Text style={styles.signin}>Sign in</Text>
          </Text> */}

        </View>
      </ScrollView>
    </View>
  );
};

export default SC3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e9e3e3"
  },

  // Naya container for image cropping
  imageContainer: {
    width: "100%",
    height: hp("35%"),
    overflow: "hidden", // Ye bahut important hai - image jo container se bahar jayega wo hidden ho jayega
  },

  headerImage: {
    width: "100%",
    height: hp("40%"), // Height badha di taake poora image load ho
    resizeMode: "cover",
    // Yeh properties image ko position karengi taake sirf head dikhe
    position: "relative",
    top: -hp("2%"), // Negative margin dekar image ko upar shift karo
    // Aap top ki value adjust karke control kar sakte ho ki kitna head dikhe
  },

  card: {
    backgroundColor: "#f5efef",
    marginTop: -hp("5%"),
    borderTopLeftRadius: wp("6%"),
    borderTopRightRadius: wp("6%"),
    padding: wp("6%")
  },

  brand: {
    textAlign: "center",
    letterSpacing: 3,
    fontSize: wp("3%"),
    marginBottom: hp("1%"),
    color: "#444"
  },

  title: {
    textAlign: "center",
    fontSize: wp("6%"),
    marginBottom: hp("3%"),
    fontWeight: "500"
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: wp("3%"),
    paddingHorizontal: wp("4%"),
    marginBottom: hp("1.8%"),
    backgroundColor: "#fff"
  },

  input: {
    flex: 1,
    height: hp("6%"),
    fontSize: wp("4%")
  },

  terms: {
    fontSize: wp("3.2%"),
    color: "#555",
    marginVertical: hp("1.5%")
  },

  signupBtn: {
    height: hp("6%"),
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: wp("2%"),
    marginBottom: hp("2%")
  },

  signupText: {
    color: "#fff",
    fontSize: wp("4%"),
    letterSpacing: 2
  },

  bottomText: {
    textAlign: "center",
    marginTop: hp("2%"),
    color: "#666"
  },

  signin: {
    textDecorationLine: "underline"
  }
});