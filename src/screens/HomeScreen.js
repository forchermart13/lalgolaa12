import React from "react";
import { View, StyleSheet, ScrollView, StatusBar } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Header from "./Header";

import TopBanner from "./Home/topbanner";
import CategoryStrip from "./Home/categoryStrip";
import FeaturedCol from "./Home/featuredCol";
import TrendingNow from "./Home/trendingNow";
import SecondBanner from "./Home/secondbanner";
import Lookbook from "./Home/lookbook";
import Newsletter from "./Home/newsletter";
import HeroBanner from "./Home/HeroBanner";
import PromoBanner from "./Home/PromoBanner";
import FeaturedProducts from "./Home/FeaturedProducts"; 
import PromoBannerVintage from "./Home/PromoBannerVintage";
const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>

      {/* STATUS BAR */}
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <Header />

      {/* BODY */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TopBanner />

        <CategoryStrip />
        <FeaturedCol />
<PromoBannerVintage />
        <TrendingNow />

        <SecondBanner />
                  <HeroBanner />

<FeaturedProducts/>
        <Lookbook />

        <Newsletter />
      </ScrollView>

    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4"
  },

  scrollContent: {
    paddingBottom: 40
  }
});