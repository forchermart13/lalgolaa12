import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Animated,
  Alert,
  ActivityIndicator
} from "react-native";
import Icon from "react-native-vector-icons/Feather";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const [contentFade] = useState(new Animated.Value(1));

  // Check if user already subscribed on component mount
  useEffect(() => {
    checkSubscriptionStatus();
  }, []);

  const checkSubscriptionStatus = async () => {
    try {
      const isSubscribed = await AsyncStorage.getItem('newsletter_subscribed');
      if (isSubscribed === 'true') {
        setSubscribed(true);
        // Animate in the thank you message
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
      }
    } catch (error) {
      console.error("Error checking subscription:", error);
    }
  };

  const saveEmailToStorage = async (emailAddress) => {
    try {
      // Save email
      await AsyncStorage.setItem('newsletter_email', emailAddress);
      
      // Save subscription status
      await AsyncStorage.setItem('newsletter_subscribed', 'true');
      
      // Save timestamp
      const timestamp = new Date().toISOString();
      await AsyncStorage.setItem('newsletter_signup_date', timestamp);
      
      // Save to subscribers list
      const existing = await AsyncStorage.getItem('newsletter_subscribers');
      let subscribers = existing ? JSON.parse(existing) : [];
      
      if (!subscribers.includes(emailAddress)) {
        subscribers.push(emailAddress);
        await AsyncStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
      }
      
      return { success: true, message: "Successfully subscribed!" };
    } catch (error) {
      console.error("Error saving email:", error);
      return { success: false, message: "Something went wrong. Please try again." };
    }
  };

  const handleSignUp = async () => {
    if (!showInput) {
      setShowInput(true);
      return;
    }

    // Email validation
    if (!email.trim()) {
      Alert.alert("Error", "Please enter your email address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    setLoading(true);

    try {
      const result = await saveEmailToStorage(email);
      
      if (result.success) {
        // Fade out content
        Animated.timing(contentFade, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => {
          setSubscribed(true);
          // Fade in thank you message
          Animated.parallel([
            Animated.timing(fadeAnim, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
              toValue: 1,
              friction: 4,
              tension: 40,
              useNativeDriver: true,
            })
          ]).start();
        });
        
        setEmail("");
        setShowInput(false);
      } else {
        Alert.alert("Info", result.message);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to subscribe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // If subscribed, show permanent thank you message
  if (subscribed) {
    return (
      <Animated.View style={[styles.container, styles.subscribedContainer]}>
        {/* Decorative Elements */}
        <View style={styles.decorativeLine} />
        <Icon name="heart" size={wp("12%")} color="rgba(184,165,106,0.3)" style={styles.decorativeHeart} />
        
        <Animated.View 
          style={[
            styles.thankYouContent,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }]
            }
          ]}
        >
          {/* Animated Heart */}
          <View style={styles.heartContainer}>
            <View style={styles.heartPulse}>
              <Icon name="heart" size={wp("12%")} color="#b8a56a" />
            </View>
          </View>
          
          <Text style={styles.thankYouTitle}>THANK YOU!</Text>
          <Text style={styles.thankYouMessage}>
            Thanks for your support!{'\n'}
            You're now part of our exclusive community
          </Text>
          
          {/* Lifetime Benefits */}
          <View style={styles.benefitsContainer}>
            <View style={styles.benefitItem}>
              <Icon name="gift" size={wp("4%")} color="#b8a56a" />
              <Text style={styles.benefitText}>Lifetime Exclusive Offers</Text>
            </View>
            <View style={styles.benefitItem}>
              <Icon name="zap" size={wp("4%")} color="#b8a56a" />
              <Text style={styles.benefitText}>Early Access to Drops</Text>
            </View>
            <View style={styles.benefitItem}>
              <Icon name="star" size={wp("4%")} color="#b8a56a" />
              <Text style={styles.benefitText}>Member-Only Events</Text>
            </View>
          </View>
          
          {/* Email Display */}
          <View style={styles.emailContainer}>
            <Icon name="mail" size={wp("3.5%")} color="#888" />
            <Text style={styles.emailText}>You're subscribed with:</Text>
          </View>
          <Text style={styles.subscribedEmail}>
            {email || (() => {
              // Try to get email from storage
              AsyncStorage.getItem('newsletter_email').then(savedEmail => {
                if (savedEmail && !email) setEmail(savedEmail);
              });
              return email || "your@email.com";
            })()}
          </Text>
          
          {/* Lifetime Badge */}
          <View style={styles.lifetimeBadge}>
            <Icon name="award" size={wp("3%")} color="#b8a56a" />
            <Text style={styles.lifetimeText}>LIFETIME MEMBER</Text>
          </View>
        </Animated.View>
      </Animated.View>
    );
  }

  // Show signup form if not subscribed
  return (
    <Animated.View style={[styles.container, { opacity: contentFade }]}>
      {/* Decorative Elements */}
      <View style={styles.decorativeLine} />
      <Icon name="mail" size={wp("8%")} color="rgba(255,255,255,0.1)" style={styles.decorativeIcon} />
      
      <Text style={styles.title}>JOIN THE DROP</Text>
      <Text style={styles.desc}>
        Be first to access new releases & exclusive deals
      </Text>

      {showInput && (
        <View style={styles.inputContainer}>
          <Icon name="mail" size={wp("4%")} color="#b8a56a" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoFocus={true}
          />
        </View>
      )}

      <TouchableOpacity 
        style={[styles.btn, loading && styles.btnDisabled]} 
        onPress={handleSignUp}
        disabled={loading}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#000" />
        ) : (
          <>
            <Text style={styles.btnText}>
              {showInput ? "SUBSCRIBE NOW" : "SIGN UP"}
            </Text>
            {!showInput && <Icon name="arrow-right" size={wp("4%")} color="#000" />}
          </>
        )}
      </TouchableOpacity>

      {/* Perks Section */}
      <View style={styles.perksContainer}>
        <View style={styles.perkItem}>
          <Icon name="gift" size={wp("4%")} color="#b8a56a" />
          <Text style={styles.perkText}>Exclusive Offers</Text>
        </View>
        <View style={styles.perkDivider} />
        <View style={styles.perkItem}>
          <Icon name="zap" size={wp("4%")} color="#b8a56a" />
          <Text style={styles.perkText}>Early Access</Text>
        </View>
        <View style={styles.perkDivider} />
        <View style={styles.perkItem}>
          <Icon name="star" size={wp("4%")} color="#b8a56a" />
          <Text style={styles.perkText}>Member Only</Text>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#111",
    padding: wp("6%"),
    marginTop: hp("2%"),
    marginHorizontal: wp("4%"),
    borderRadius: 30,
    position: "relative",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  subscribedContainer: {
    minHeight: hp("35%"),
    justifyContent: "center",
  },
  decorativeLine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: "#b8a56a",
  },
  decorativeIcon: {
    position: "absolute",
    bottom: 20,
    right: 20,
    opacity: 0.1,
  },
  decorativeHeart: {
    position: "absolute",
    bottom: 20,
    right: 20,
    opacity: 0.1,
  },
  title: {
    color: "#fff",
    fontSize: wp("6%"),
    fontWeight: "700",
    marginBottom: hp("1%"),
    letterSpacing: 2,
  },
  desc: {
    color: "#aaa",
    fontSize: wp("3.5%"),
    marginBottom: hp("2%"),
    lineHeight: wp("5%"),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    marginBottom: hp("2%"),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: wp("3%"),
  },
  inputIcon: {
    marginRight: wp("2%"),
  },
  input: {
    flex: 1,
    color: "#fff",
    fontSize: wp("3.5%"),
    paddingVertical: hp("1.5%"),
    fontFamily: "System",
  },
  btn: {
    backgroundColor: "#fff",
    paddingVertical: hp("1.5%"),
    alignItems: "center",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    gap: wp("2%"),
    shadowColor: "#fff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  btnDisabled: {
    opacity: 0.7,
  },
  btnText: {
    color: "#000",
    fontWeight: "700",
    fontSize: wp("3.5%"),
    letterSpacing: 1,
  },
  perksContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp("2.5%"),
    paddingTop: hp("2%"),
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
  },
  perkItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("1.5%"),
  },
  perkText: {
    color: "#888",
    fontSize: wp("2.8%"),
    fontWeight: "500",
  },
  perkDivider: {
    width: 1,
    height: hp("2%"),
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  
  // Thank You Section Styles
  thankYouContent: {
    alignItems: "center",
    padding: wp("2%"),
  },
  heartContainer: {
    marginBottom: hp("2%"),
    position: "relative",
  },
  heartPulse: {
    backgroundColor: "rgba(184,165,106,0.1)",
    width: wp("25%"),
    height: wp("20%"),
    borderRadius: wp("10%"),
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#b8a56a",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  thankYouTitle: {
    color: "#b8a56a",
    fontSize: wp("6%"),
    fontWeight: "700",
    marginBottom: hp("1%"),
    letterSpacing: 2,
  },
  thankYouMessage: {
    color: "#fff",
    fontSize: wp("4%"),
    textAlign: "center",
    marginBottom: hp("3%"),
    lineHeight: wp("5.5%"),
  },
  benefitsContainer: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 20,
    padding: wp("4%"),
    marginBottom: hp("3%"),
    width: "100%",
    borderWidth: 1,
    borderColor: "rgba(184,165,106,0.2)",
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("2%"),
    marginBottom: hp("1%"),
  },
  benefitText: {
    color: "#ccc",
    fontSize: wp("3%"),
    fontWeight: "500",
  },
  emailContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("1%"),
    marginBottom: hp("0.5%"),
  },
  emailText: {
    color: "#888",
    fontSize: wp("2.8%"),
  },
  subscribedEmail: {
    color: "#b8a56a",
    fontSize: wp("3.2%"),
    fontWeight: "600",
    marginBottom: hp("2%"),
  },
  lifetimeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("1.5%"),
    backgroundColor: "rgba(184,165,106,0.1)",
    paddingVertical: hp("0.6%"),
    paddingHorizontal: wp("4%"),
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(184,165,106,0.3)",
  },
  lifetimeText: {
    color: "#b8a56a",
    fontSize: wp("2.5%"),
    fontWeight: "600",
    letterSpacing: 1,
  },
});

export default Newsletter;