import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import DOMAIN from "../domain";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";

// Type definitions
interface Category {
  id: number;
  name: string;
  image: string;
  image_url?: string;
  status: string;
  created_at: string;
  updated_at: string;
  subcategories: any[];
}

interface ApiResponse {
  status: boolean;
  categories: Category[];
}

// Storage keys
const STORAGE_KEYS = {
  CATEGORIES: '@app_categories',
  CATEGORIES_TIMESTAMP: '@app_categories_timestamp'
};

// Cache duration: 1 hour
const CACHE_DURATION = 60 * 60 * 1000;

// Quick filters data
const quickFilters = [
  { name: 'New', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=100&auto=format' },
  { name: 'Popular', image: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=100&auto=format' },
  { name: 'Limited', image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=100&auto=format' },
  { name: 'Trending', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=100&auto=format' }
];

const CategoryStrip = () => {
  const navigation = useNavigation();
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch categories from API
  const fetchCategoriesFromAPI = async () => {
    try {
      console.log('🔄 Fetching categories from API...');
      console.log('🌐 API URL:', `${DOMAIN}/api/categories/`);
      
      const response = await fetch(`${DOMAIN}/api/categories/`);
      console.log('📡 Response status:', response.status);
      
      const data: ApiResponse = await response.json();
      console.log('📦 API Response received');
      
      if (data.status && data.categories) {
        console.log('✅ Categories found in API response:', data.categories.length);
        
        // Filter only active categories
        const activeCategories = data.categories.filter(cat => cat.status === 'active');
        console.log('🎯 Active categories:', activeCategories.length);
        
        setCategories(activeCategories);
        
        // Set first category as selected by default if available
        if (activeCategories.length > 0 && !selectedCategory) {
          console.log('🔘 Setting default selected category:', activeCategories[0].id, activeCategories[0].name);
          setSelectedCategory(activeCategories[0].id);
        }
        
        // Store in AsyncStorage
        await AsyncStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(activeCategories));
        await AsyncStorage.setItem(STORAGE_KEYS.CATEGORIES_TIMESTAMP, Date.now().toString());
        console.log('💾 Categories stored in AsyncStorage');
        
        return activeCategories;
      } else {
        console.log('⚠️ API returned status false or no categories');
        return [];
      }
    } catch (error) {
      console.error('❌ Error fetching categories:', error);
      return [];
    }
  };

  // Load categories from AsyncStorage
  const loadCategoriesFromStorage = async () => {
    try {
      console.log('📀 Loading categories from AsyncStorage...');
      const storedCategories = await AsyncStorage.getItem(STORAGE_KEYS.CATEGORIES);
      const storedTimestamp = await AsyncStorage.getItem(STORAGE_KEYS.CATEGORIES_TIMESTAMP);
      
      if (storedCategories) {
        const parsedCategories = JSON.parse(storedCategories);
        console.log('📀 Loaded from storage:', parsedCategories.length, 'categories');
        
        setCategories(parsedCategories);
        
        // Set first category as selected by default
        if (parsedCategories.length > 0 && !selectedCategory) {
          console.log('🔘 Setting selected category from storage:', parsedCategories[0].id);
          setSelectedCategory(parsedCategories[0].id);
        }
        
        // Check if cache is expired
        if (storedTimestamp) {
          const timestamp = parseInt(storedTimestamp);
          const now = Date.now();
          const age = now - timestamp;
          console.log('Cache age:', age, 'ms');
          
          if (now - timestamp > CACHE_DURATION) {
            console.log('⏰ Cache expired, fetching fresh data in background');
            fetchCategoriesFromAPI();
          }
        }
        return parsedCategories;
      }
      console.log('📀 No stored categories found');
      return null;
    } catch (error) {
      console.error('❌ Error loading categories from storage:', error);
      return null;
    }
  };

  // Initial load
  useEffect(() => {
    console.log('🚀 Component mounted, loading data...');
    loadData();
  }, []);

  const loadData = async () => {
    console.log('🔄 Starting data load...');
    setLoading(true);
    
    // Try to load from storage first
    const storedData = await loadCategoriesFromStorage();
    
    if (!storedData || storedData.length === 0) {
      console.log('📀 No stored data or empty, fetching from API...');
      await fetchCategoriesFromAPI();
    }
    
    setLoading(false);
    console.log('🏁 Data loading complete. Categories count:', categories.length);
  };

  // Get full image URL - now using image_url if available
  const getImageUrl = (category: Category) => {
    // First check if image_url exists (from API)
    if (category.image_url) {
      console.log('🖼️ Using image_url:', category.image_url);
      return category.image_url;
    }
    
    // Fallback to constructing URL from image field
    if (category.image) {
      if (category.image.startsWith('http')) {
        return category.image;
      }
      // Construct URL with proper path for categories
const fullUrl = `https://lal.aclothingstudio.com/category/${category.image}`;
      console.log('🖼️ Constructed image URL:', fullUrl);
      return fullUrl;
    }
    
    console.log('⚠️ No image available for category:', category.name);
    return 'https://via.placeholder.com/100x100?text=No+Image';
  };

  // Handle category press - navigate to CategoryScreen
  const handleCategoryPress = (category: Category) => {
    console.log('👆 Category pressed:', category.id, category.name);
    console.log('Navigating to CategoryScreen with params:', {
      categoryId: category.id,
      categoryName: category.name,
      categoryImage: getImageUrl(category),
      categoryData: category
    });
    
    setSelectedCategory(category.id);
    
    // Navigate to CategoryScreen (which is registered as a Tab.Screen)
    navigation.navigate('Category', {
      categoryId: category.id,
      categoryName: category.name,
      categoryImage: getImageUrl(category),
      categoryData: category // Pass full category data if needed
    });
  };

  // Handle quick filter press
  const handleFilterPress = (filterName: string) => {
    console.log('🔍 Filter pressed:', filterName);
    navigation.navigate('Category', {
      filter: filterName.toLowerCase(),
      filterName: filterName,
      isFilter: true
    });
  };

  if (loading) {
    console.log('⏳ Loading state: true');
    return (
      <View style={styles.loadingWrapper}>
        <ActivityIndicator size="small" color="#000" />
      </View>
    );
  }

  console.log('✅ Rendering with', categories.length, 'categories');

  return (
    <View style={styles.wrapper}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>SHOP BY</Text>
          <Text style={styles.subtitle}>CATEGORY</Text>
        </View>
        <View style={styles.headerLine} />
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {categories.length === 0 ? (
          <Text style={styles.noDataText}>No categories available</Text>
        ) : (
          categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              activeOpacity={0.7}
              onPress={() => handleCategoryPress(category)}
              style={[
                styles.categoryBtn,
                selectedCategory === category.id && styles.selectedBtn
              ]}
            >
              <Image 
                source={{ uri: getImageUrl(category) }} 
                style={[
                  styles.categoryImage,
                  selectedCategory === category.id && styles.selectedCategoryImage
                ]}
                onError={(e) => console.log(`❌ Failed to load image for ${category.name}:`, e.nativeEvent.error)}
                onLoad={() => console.log(`✅ Image loaded for ${category.name}`)}
              />
              <Text 
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.selectedText
                ]}
              >
                {category.name}
              </Text>
              
              {/* Optional overlay for selected state */}
              {selectedCategory === category.id && (
                <View style={styles.selectedOverlay} />
              )}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Quick Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterStrip}
        contentContainerStyle={styles.filterContainer}
      >
        {quickFilters.map((filter, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.filterChip}
            onPress={() => handleFilterPress(filter.name)}
          >
            <Image source={{ uri: filter.image }} style={styles.filterImage} />
            <Text style={styles.filterText}>{filter.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: hp("1.5%"),
    backgroundColor: "#fff",
    paddingVertical: hp("2%"),
    borderRadius: 30,
    marginHorizontal: wp("1%"),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  loadingWrapper: {
    marginVertical: hp("1.5%"),
    backgroundColor: "#fff",
    paddingVertical: hp("4%"),
    borderRadius: 30,
    marginHorizontal: wp("1%"),
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: wp("5%"),
    marginBottom: hp("1%"),
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  title: {
    fontSize: wp("4%"),
    fontWeight: "600",
    color: "#888",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: wp("4.5%"),
    fontWeight: "800",
    color: "#000",
    marginLeft: wp("1%"),
    letterSpacing: 1,
  },
  headerLine: {
    flex: 1,
    height: 2,
    backgroundColor: "#f0f0f0",
    marginLeft: wp("3%"),
    borderRadius: 1,
  },
  container: {
    paddingHorizontal: wp("4%"),
    gap: wp("3%"),
    paddingBottom: hp("1%"),
  },
  categoryBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: hp("0.8%"),
    paddingHorizontal: wp("3%"),
    paddingRight: wp("4%"),
    borderRadius: 40,
    backgroundColor: "#f8f8f8",
    borderWidth: 1,
    borderColor: "#eee",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    position: "relative",
    overflow: "hidden",
  },
  selectedBtn: {
    backgroundColor: "#000",
    borderColor: "#000",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  categoryImage: {
    width: wp("8%"),
    height: wp("8%"),
    borderRadius: wp("4%"),
    marginRight: wp("2%"),
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
  },
  selectedCategoryImage: {
    borderColor: "#fff",
    borderWidth: 1.5,
  },
  categoryText: {
    fontSize: wp("3.5%"),
    fontWeight: "600",
    color: "#444",
    letterSpacing: 0.5,
  },
  selectedText: {
    color: "#fff",
    fontWeight: "700",
  },
  selectedOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 40,
  },
  filterStrip: {
    marginTop: hp("1.5%"),
    marginBottom: hp("0.5%"),
  },
  filterContainer: {
    paddingHorizontal: wp("5%"),
    gap: wp("2%"),
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingVertical: hp("0.4%"),
    paddingHorizontal: wp("2%"),
    paddingRight: wp("3%"),
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#eee",
    gap: wp("1.5%"),
  },
  filterImage: {
    width: wp("5%"),
    height: wp("5%"),
    borderRadius: wp("2.5%"),
  },
  filterText: {
    fontSize: wp("3%"),
    color: "#666",
    fontWeight: "500",
  },
  noDataText: {
    fontSize: wp("4%"),
    color: "#999",
    textAlign: "center",
    paddingHorizontal: wp("5%"),
    paddingVertical: hp("2%"),
  },
});

export default CategoryStrip;