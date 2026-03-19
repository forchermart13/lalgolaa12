import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Modal,              // 👈 Added for success modal
  Alert
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Feather";
import Toast from "react-native-toast-message";
import DOMAIN from "./domain";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const SC2 = () => {
  const navigation = useNavigation();

  const [hidePass, setHidePass] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);  // 👈 Success modal state

  const showToast = (type, text1, text2) => {
    Toast.show({
      type: type,
      text1: text1,
      text2: text2,
      position: "top",
      visibilityTime: 3000,
      autoHide: true,
      topOffset: hp("5%"),
    });
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async () => {
    console.log("🚀 LOGIN STARTED");
    console.log("📧 Email:", email);
    console.log("🔑 Password:", password);

    if (!email || !password) {
      console.log("❌ Validation Failed: Empty fields");
      showToast("error", "Error", "Please fill in all fields");
      return;
    }

    // Email validation
    if (!validateEmail(email)) {
      console.log("❌ Invalid Email Format");
      showToast("error", "Invalid Email", "Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      console.log("❌ Password too short");
      showToast("error", "Invalid Password", "Min 6 characters required");
      return;
    }

    setLoading(true);

    try {
      const url = DOMAIN + "login";
      console.log("🌐 API URL:", url);

      const payload = {
        email: email,     // 🔥 Changed from 'login' to 'email' for email-based login
        password: password
      };

      console.log("📦 Request Payload:", payload);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      console.log("📡 Raw Response Status:", response.status);

      const data = await response.json();
      console.log("📥 Full Response Data:", data);

      if (response.status === 200 && data.status) {
        console.log("✅ LOGIN SUCCESS");
        console.log("🔐 TOKEN =>", data.token);
        console.log("👤 USER =>", data.user);

        await AsyncStorage.setItem("token", data.token);
        await AsyncStorage.setItem("asy_user", JSON.stringify(data.user));

        console.log("💾 Saved token & user");

        // Show success modal
        setModalVisible(true);

        // Clear form
        setEmail("");
        setPassword("");

        // Navigate to Home after 2 seconds
        setTimeout(() => {
          setModalVisible(false);
          navigation.replace("Home");
        }, 2000);

      } else {
        console.log("❌ LOGIN FAILED");
        console.log("⚠️ Message:", data.message);

        showToast(
          "error",
          "Login Failed",
          data.message || "Invalid credentials"
        );
      }

    } catch (error) {
      console.log("🔥 ERROR OCCURRED");
      console.log("📛 Error:", error);

      showToast("error", "Error", "Server error");
    } finally {
      setLoading(false);
    }

    console.log("🏁 LOGIN END");
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* IMAGE HEADER */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../images/loginreal.png")}
            style={styles.headerImage}
          />
        </View>

        {/* CARD */}
        <View style={styles.card}>
          <Text style={styles.brand}>A CLOTHING STUDIO</Text>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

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
              autoCorrect={false}
            />
            <Icon name="mail" size={20} color={email ? "#111" : "#777"} />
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

          {/* Forgot Password Link */}
          {/* <TouchableOpacity style={styles.forgotContainer}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity> */}

          {/* SIGN IN BUTTON with loading indicator */}
          <TouchableOpacity
            style={[
              styles.signinBtn,
              (!email || !password || loading) && styles.signinBtnDisabled
            ]}
            onPress={handleLogin}
            disabled={!email || !password || loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.signinText}>SIGN IN</Text>
            )}
          </TouchableOpacity>

          {/* OR DIVIDER */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Always Welcome❤️</Text>
            <View style={styles.dividerLine} />
          </View>
        </View>
      </ScrollView>

      {/* SUCCESS MODAL */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.successIcon}>
              <Icon name="check" size={40} color="#fff" />
            </View>
            <Text style={styles.modalTitle}>Welcome Back!</Text>
            <Text style={styles.modalMessage}>
              Login successful. Redirecting to home...
            </Text>
            <ActivityIndicator size="small" color="#111" style={styles.modalLoader} />
          </View>
        </View>
      </Modal>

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
    top: -hp("5%"),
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
    fontSize: wp("4%"),
    color: "#111"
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
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center"
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: wp("5%"),
    padding: wp("8%"),
    alignItems: "center",
    width: wp("80%"),
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4
  },
  successIcon: {
    width: wp("15%"),
    height: wp("15%"),
    borderRadius: wp("7.5%"),
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: hp("2%")
  },
  modalTitle: {
    fontSize: wp("6%"),
    fontWeight: "bold",
    color: "#111",
    marginBottom: hp("1%")
  },
  modalMessage: {
    fontSize: wp("4%"),
    color: "#666",
    textAlign: "center",
    marginBottom: hp("2%")
  },
  modalLoader: {
    marginTop: hp("1%")
  }
});