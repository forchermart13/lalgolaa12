import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  ActivityIndicator
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import DOMAIN from "./domain";
import Icon from "react-native-vector-icons/Feather";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const SC3 = () => {
  const [hidePass, setHidePass] = useState(true);
  const [hideConfirm, setHideConfirm] = useState(true);
  const navigation = useNavigation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);  // success modal

  // State for terms & privacy modal
  const [termsModalVisible, setTermsModalVisible] = useState(false);
  const [termsModalType, setTermsModalType] = useState('terms'); // 'terms' or 'policy'

  const showToast = (type, t1, t2) => {
    Toast.show({
      type,
      text1: t1,
      text2: t2,
      position: "top"
    });
  };

  const handleRegister = async () => {
    console.log("🚀 REGISTER START");

    if (!name || !email || !password || !confirmPassword) {
      showToast("error", "Error", "All fields required");
      return;
    }

    if (password !== confirmPassword) {
      showToast("error", "Error", "Passwords do not match");
      return;
    }

    if (password.length < 6) {
      showToast("error", "Error", "Password too short");
      return;
    }

    setLoading(true);

    try {
      const url = DOMAIN + "register";

      const payload = {
        name: name,
        email: email,
        password: password,
        password_confirmation: confirmPassword
      };

      console.log("📦 Payload:", payload);

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      console.log("📥 Response:", data);

      if (res.status === 200 || data.status) {
        console.log("✅ REGISTER SUCCESS");

        await AsyncStorage.setItem("token", data.token);
        await AsyncStorage.setItem("asy_user", JSON.stringify(data.user));

        setModalVisible(true);

        setName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");

        setTimeout(() => {
          setModalVisible(false);
          navigation.replace("Home");
        }, 2000);

      } else {
        showToast("error", "Error", data.message || "Registration failed");
      }
    } catch (err) {
      console.log("🔥 ERROR:", err);
      showToast("error", "Error", "Server error");
    } finally {
      setLoading(false);
    }

    console.log("🏁 REGISTER END");
  };

  // Function to open terms modal with appropriate content
  const openTermsModal = (type) => {
    setTermsModalType(type);
    setTermsModalVisible(true);
  };

  // Full corporate Terms of Service content with company name A-Clothing Studio
  const termsContent = `
TERMS OF SERVICE

Last Updated: March 19, 2026

1. ACCEPTANCE OF TERMS
Welcome to A-Clothing Studio ("Company," "we," "our," "us"). By accessing or using our mobile application and services (collectively, the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, please do not use the Service.

2. ELIGIBILITY
You must be at least 18 years old to use the Service. By agreeing to these Terms, you represent and warrant that you are of legal age and have the capacity to enter into a binding agreement.

3. ACCOUNT REGISTRATION
To access certain features, you may need to register for an account. You agree to provide accurate, current, and complete information and to update it as necessary. You are responsible for safeguarding your password and for all activities under your account. Notify us immediately of any unauthorized use.

4. PRODUCTS AND ORDERS
All products are subject to availability. We reserve the right to discontinue any product, correct pricing errors, and refuse or cancel orders at our discretion. Prices are in local currency and exclude applicable taxes and shipping fees.

5. PAYMENT
You agree to pay all charges associated with your purchases, including applicable taxes and shipping fees. We use third-party payment processors and do not store your payment information. By providing payment details, you represent that you are authorized to use the payment method.

6. SHIPPING AND DELIVERY
Delivery times are estimates only and not guaranteed. Risk of loss passes to you upon delivery. We are not responsible for delays caused by carriers or customs.

7. RETURNS AND REFUNDS
Please review our Return Policy available on the app. Returns must meet our guidelines. Refunds will be processed to the original payment method within a reasonable time.

8. INTELLECTUAL PROPERTY
All content on the Service, including images, text, logos, and software, is our property or licensed to us and protected by copyright, trademark, and other laws. You may not copy, modify, or distribute any content without our written consent.

9. USER CONDUCT
You agree not to:
- Use the Service for any unlawful purpose.
- Impersonate any person or entity.
- Interfere with the operation of the Service.
- Upload viruses or malicious code.
- Attempt to gain unauthorized access to our systems.

10. THIRD-PARTY LINKS
The Service may contain links to third-party websites. We are not responsible for their content or practices. Your use is at your own risk.

11. DISCLAIMER OF WARRANTIES
THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE." WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT GUARANTEE THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE.

12. LIMITATION OF LIABILITY
TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE SERVICE. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE PAST SIX MONTHS.

13. INDEMNIFICATION
You agree to indemnify and hold us harmless from any claims, losses, or expenses arising from your violation of these Terms or your use of the Service.

14. MODIFICATIONS TO TERMS
We may update these Terms from time to time. Continued use of the Service after changes constitutes acceptance. We will notify you of material changes via the app or email.

15. GOVERNING LAW
These Terms are governed by the laws of [Your Country/State], without regard to conflict of law principles.

16. DISPUTE RESOLUTION
Any disputes shall first be attempted to be resolved through informal negotiation. If unresolved, disputes shall be submitted to binding arbitration in [Your City] in accordance with the rules of the [Arbitration Association]. You waive the right to participate in class actions.

17. SEVERABILITY
If any provision of these Terms is found unenforceable, the remaining provisions shall remain in full force and effect.

18. ENTIRE AGREEMENT
These Terms constitute the entire agreement between you and us regarding the Service and supersede any prior agreements.

19. CONTACT US
For questions, please contact us at support@aclothingstudio.com.
`;

  // Full corporate Privacy Policy content with company name A-Clothing Studio
  const privacyContent = `
PRIVACY POLICY

Last Updated: March 19, 2026

A-Clothing Studio ("Company," "we," "our," "us") respects your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and services (the "Service"). Please read it carefully. By using the Service, you consent to the practices described.

1. INFORMATION WE COLLECT
We collect information you provide directly to us, such as when you register, place an order, or contact support. This may include:
- Name, email address, phone number, shipping/billing address.
- Payment information (processed by third-party providers; we do not store full payment details).
- Account credentials.
- Communications and preferences.

We also automatically collect certain information when you use the Service:
- Device information (model, OS, unique device identifiers, IP address).
- Usage data (pages viewed, actions taken, time spent).
- Location data (with your consent).
- Cookies and similar technologies.

2. HOW WE USE YOUR INFORMATION
We use the information to:
- Provide, maintain, and improve the Service.
- Process transactions and send related communications.
- Respond to your inquiries and provide customer support.
- Personalize your experience and deliver relevant content.
- Send promotional messages, offers, and updates (you may opt out).
- Detect, prevent, and address technical issues or fraud.
- Comply with legal obligations.

3. SHARING YOUR INFORMATION
We may share your information with:
- Service providers who assist in operating the Service (e.g., payment processors, shipping carriers, analytics providers).
- Business partners for joint offerings (with your consent).
- Legal authorities if required by law or to protect rights and safety.
- In connection with a business transfer (merger, acquisition, or sale of assets).

We do not sell your personal information to third parties.

4. DATA RETENTION
We retain your information as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law.

5. SECURITY
We implement reasonable technical and organizational measures to protect your information. However, no method of transmission over the Internet or electronic storage is 100% secure. You acknowledge that you provide your information at your own risk.

6. YOUR RIGHTS AND CHOICES
Depending on your jurisdiction, you may have the right to:
- Access, correct, or delete your personal information.
- Object to or restrict processing.
- Data portability.
- Withdraw consent at any time.
- Lodge a complaint with a supervisory authority.

To exercise these rights, please contact us at privacy@aclothingstudio.com.

7. CHILDREN'S PRIVACY
The Service is not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected such information, we will take steps to delete it.

8. INTERNATIONAL DATA TRANSFERS
Your information may be transferred to and processed in countries other than your own. We take appropriate safeguards to ensure your information is protected.

9. CHANGES TO THIS POLICY
We may update this Privacy Policy from time to time. We will notify you of material changes by posting the new policy on the app and updating the "Last Updated" date. Your continued use constitutes acceptance.

10. CONTACT US
If you have questions about this Privacy Policy, please contact us at:
Email: privacy@aclothingstudio.com
Address: A-Clothing Studio, [Your Business Address]
`;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* IMAGE HEADER */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../images/register.png")}
            style={styles.headerImage}
          />
        </View>

        {/* CARD */}
        <View style={styles.card}>
          <Text style={styles.brand}>A-CLOTHING STUDIO</Text>
          <Text style={styles.title}>Create an account</Text>

          {/* FULL NAME */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Full Name"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* EMAIL */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Email Address"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
            <Icon name="mail" size={20} color="#777"/>
          </View>

          {/* PASSWORD */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Password"
              secureTextEntry={hidePass}
              style={styles.input}
              value={password}
              onChangeText={setPassword}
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
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity onPress={() => setHideConfirm(!hideConfirm)}>
              <Icon
                name={hideConfirm ? "eye-off" : "eye"}
                size={20}
                color="#777"
              />
            </TouchableOpacity>
          </View>

          {/* Terms and Privacy with tappable links */}
          <Text style={styles.terms}>
            By signing up, you agree to our{' '}
            <Text style={styles.link} onPress={() => openTermsModal('terms')}>
              Terms of Service
            </Text>
            {' and '}
            <Text style={styles.link} onPress={() => openTermsModal('policy')}>
              Privacy Policy
            </Text>.
          </Text>

          {/* SIGN UP BUTTON */}
          <TouchableOpacity 
            style={[
              styles.signupBtn,
              (!name || !email || !password || !confirmPassword || loading) && styles.signupBtnDisabled
            ]}
            onPress={handleRegister}
            disabled={!name || !email || !password || !confirmPassword || loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.signupText}>SIGN UP</Text>
            )}
          </TouchableOpacity>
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
            <Text style={styles.modalTitle}>Success!</Text>
            <Text style={styles.modalMessage}>
              Your account has been created successfully.
            </Text>
            <Text style={styles.modalRedirect}>
              Redirecting to home...
            </Text>
          </View>
        </View>
      </Modal>

      {/* TERMS & PRIVACY MODAL with fade animation */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={termsModalVisible}
        onRequestClose={() => setTermsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, styles.termsModalContent]}>
            <Text style={styles.termsModalTitle}>
              {termsModalType === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
            </Text>
            <ScrollView style={styles.termsModalScroll}>
              <Text style={styles.termsModalText}>
                {termsModalType === 'terms' ? termsContent : privacyContent}
              </Text>
            </ScrollView>
            <TouchableOpacity
              style={styles.termsModalCloseBtn}
              onPress={() => setTermsModalVisible(false)}
            >
              <Text style={styles.termsModalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Toast Component */}
      <Toast />
    </View>
  );
};

export default SC3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e9e3e3"
  },

  imageContainer: {
    width: "100%",
    height: hp("35%"),
    overflow: "hidden",
  },

  headerImage: {
    width: "100%",
    height: hp("40%"),
    resizeMode: "cover",
    position: "relative",
    top: -hp("2%"),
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

  link: {
    color: "#007BFF",
    textDecorationLine: "underline"
  },

  signupBtn: {
    height: hp("6%"),
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: wp("2%"),
    marginBottom: hp("2%")
  },

  signupBtnDisabled: {
    backgroundColor: "#888",
    opacity: 0.6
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
  },

  // Success modal styles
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
    marginBottom: hp("1%")
  },

  modalRedirect: {
    fontSize: wp("3.5%"),
    color: "#999",
    marginTop: hp("1%")
  },

  // Terms modal custom styles
  termsModalContent: {
    padding: wp("5%"),
    maxHeight: hp("70%")
  },

  termsModalTitle: {
    fontSize: wp("5%"),
    fontWeight: "bold",
    color: "#111",
    marginBottom: hp("2%"),
    textAlign: "center"
  },

  termsModalScroll: {
    maxHeight: hp("50%"),
    marginBottom: hp("2%")
  },

  termsModalText: {
    fontSize: wp("3.5%"),
    color: "#333",
    lineHeight: wp("5%")
  },

  termsModalCloseBtn: {
    backgroundColor: "#111",
    paddingVertical: hp("1.5%"),
    paddingHorizontal: wp("8%"),
    borderRadius: wp("2%"),
    alignSelf: "center"
  },

  termsModalCloseText: {
    color: "#fff",
    fontSize: wp("4%"),
    fontWeight: "600"
  }
});