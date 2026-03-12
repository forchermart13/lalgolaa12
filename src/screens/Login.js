import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert
} from "react-native";

import Icon from "react-native-vector-icons/Feather";
import Toast from "react-native-toast-message";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const SC2 = () => {

  const [hidePass, setHidePass] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const showToast = (type, text1, text2) => {
    Toast.show({
      type: type, // 'success' | 'error' | 'info'
      text1: text1,
      text2: text2,
      position: "top",
      visibilityTime: 3000,
      autoHide: true,
      topOffset: hp("5%"),
    });
  };

  const handleLogin = () => {
    if (!email || !password) {
      showToast(
        "error",
        "Error",
        "Please fill in all fields"
      );
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      showToast(
        "error",
        "Invalid Email",
        "Please enter a valid email address"
      );
      return;
    }

    if (password.length < 6) {
      showToast(
        "error",
        "Invalid Password",
        "Password must be at least 6 characters"
      );
      return;
    }

    // Success toast
    showToast(
      "success",
      "Success",
      "Login successful!"
    );

    // Clear form after success
    setEmail("");
    setPassword("");
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* IMAGE HEADER - SIRF HEAD DIKHEGA */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../images/loginreal.png")}
            style={styles.headerImage}
          />
        </View>

        {/* CARD */}
        <View style={styles.card}>

          <Text style={styles.brand}>
            A CLOTHING STUDIO
          </Text>

          <Text style={styles.title}>
            Welcome Back
          </Text>

          <Text style={styles.subtitle}>
            Sign in to continue
          </Text>

          {/* EMAIL */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Email Address"
              placeholderTextColor="#666"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Icon 
              name="mail" 
              size={20} 
              color={email ? "#111" : "#777"} 
            />
          </View>

          {/* PASSWORD */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Password"
              secureTextEntry={hidePass}
              placeholderTextColor="#666"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setHidePass(!hidePass)}>
              <Icon
                name={hidePass ? "eye-off" : "eye"}
                size={20}
                color={password ? "#111" : "#777"}
              />
            </TouchableOpacity>
          </View>

     

          {/* SIGN IN BUTTON */}
          <TouchableOpacity 
            style={[
              styles.signinBtn,
              (!email || !password) && styles.signinBtnDisabled
            ]}
            onPress={handleLogin}
            disabled={!email || !password}
          >
            <Text style={styles.signinText}>
              SIGN IN
            </Text>
          </TouchableOpacity>

          {/* OR DIVIDER */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Always Welcome❤️</Text>
            <View style={styles.dividerLine} />
          </View>


        </View>
      </ScrollView>

      {/* Toast Component - Add this at the end of your main View */}
      <Toast />
    </View>
  );
};

export default SC2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5efef"
  },

  // Image container for cropping
  imageContainer: {
    width: "100%",
    height: hp("30%"),
    overflow: "hidden",
  },

  headerImage: {
    width: "100%",
    height: hp("40%"),
    resizeMode: "cover",
    position: "relative",
    top: -hp("5%"), // Adjust this value to show more/less of the head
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
    fontWeight: "500",
    color: "#111"
  },

  subtitle: {
    textAlign: "center",
    fontSize: wp("3.5%"),
    color: "#666",
    marginBottom: hp("3%"),
    marginTop: hp("0.5%")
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

  forgotContainer: {
    alignItems: "flex-end",
    marginBottom: hp("2.5%")
  },

  forgotText: {
    color: "#666",
    fontSize: wp("3.5%"),
    textDecorationLine: "underline"
  },

  signinBtn: {
    height: hp("6%"),
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: wp("2%"),
    marginBottom: hp("2%")
  },

  signinBtnDisabled: {
    backgroundColor: "#888",
    opacity: 0.6
  },

  signinText: {
    color: "#fff",
    fontSize: wp("4%"),
    letterSpacing: 2,
    fontWeight: "500"
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: hp("2%")
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#ddd"
  },

  dividerText: {
    color: "#666",
    paddingHorizontal: wp("4%"),
    fontSize: wp("3.5%")
  },

  bottomText: {
    textAlign: "center",
    marginTop: hp("2%"),
    color: "#666",
    fontSize: wp("3.8%")
  },

  signup: {
    color: "#111",
    fontWeight: "600",
    textDecorationLine: "underline"
  }
});