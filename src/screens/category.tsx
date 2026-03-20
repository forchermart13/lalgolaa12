import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  FlatList,
  Dimensions,
  Alert
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import DOMAIN from "./domain";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from "react-native-responsive-screen";
import Header from "./Header";
const { width } = Dimensions.get('window');

// Type definitions
interface Size {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  pivot: {
    product_id: number;
    size_id: number;
  };
}

interface ProductImage {
  id: number;
  product_id: number;
  image: string;
  created_at: string;
  updated_at: string;
}

interface Product {
  id: number;
  subcategory_id: number;
  name: string;
  description: string;
  image: string;
  price: string;
  compare_price: string;
  size_id: null | number;
  status: string;
  created_at: string;
  updated_at: string;
  images: ProductImage[];
  sizes: Size[];
}

interface Subcategory {
  id: number;
  category_id: number;
  name: string;
  image: string;
  status: string;
  created_at: string;
  updated_at: string;
  products: Product[];
}

interface Category {
  id: number;
  name: string;
  image: string;
  image_url?: string;
  status: string;
  created_at: string;
  updated_at: string;
  subcategories: Subcategory[];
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

const CategoryScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [products, setProducts] = useState<Product[]>([]);
  const [categoryName, setCategoryName] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Get category params from navigation
  useEffect(() => {
    const params = route.params as any;
    if (params) {
      console.log('📦 Received params:', params);
      
      if (params.categoryId && params.categoryName) {
        // If we have category data from navigation
        console.log('✅ Loading products for category:', params.categoryName);
        setCategoryName(params.categoryName);
        loadProductsFromCategoryData(params.categoryData || params.categoryId);
      } else if (params.filter) {
        // Handle quick filters
        console.log('🔍 Loading filtered products:', params.filterName);
        setCategoryName(params.filterName);
        loadFilteredProducts(params.filter);
      }
    } else {
      console.log('⚠️ No params received, loading default categories');
      loadAllProducts();
    }
  }, []);

  // Load products from category data passed via navigation
  const loadProductsFromCategoryData = async (categoryData: any) => {
    setLoading(true);
    
    try {
      let category: Category | null = null;
      
      // Check if we got full category data or just ID
      if (categoryData && categoryData.subcategories) {
        // We have full category data
        category = categoryData;
      } else if (typeof categoryData === 'number') {
        // We only have category ID, need to fetch from storage/API
        category = await getCategoryById(categoryData);
      }
      
      if (category && category.subcategories) {
        // Extract all products from all subcategories
        const allProducts: Product[] = [];
        category.subcategories.forEach(subcategory => {
          if (subcategory.products && subcategory.products.length > 0) {
            console.log(`  📦 ${subcategory.name}: ${subcategory.products.length} products`);
            allProducts.push(...subcategory.products);
          }
        });
        
        console.log('✅ Total products found:', allProducts.length);
        setProducts(allProducts);
        
        // Update navigation title
        navigation.setOptions({
          title: category.name,
          headerTitle: category.name
        });
      } else {
        console.log('⚠️ No products found in category');
        setProducts([]);
      }
    } catch (error) {
      console.error('❌ Error loading products:', error);
      Alert.alert('Error', 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  // Get category by ID from storage
  const getCategoryById = async (categoryId: number): Promise<Category | null> => {
    try {
      const storedCategories = await AsyncStorage.getItem(STORAGE_KEYS.CATEGORIES);
      if (storedCategories) {
        const categories: Category[] = JSON.parse(storedCategories);
        const category = categories.find(cat => cat.id === categoryId);
        if (category) {
          console.log('📀 Found category in storage:', category.name);
          return category;
        }
      }
      
      // If not in storage, fetch from API
      console.log('🔄 Fetching category from API...');
      const response = await fetch(`${DOMAIN}/api/categories/`);
      const data: ApiResponse = await response.json();
      
      if (data.status && data.categories) {
        const category = data.categories.find(cat => cat.id === categoryId);
        return category || null;
      }
      return null;
    } catch (error) {
      console.error('❌ Error getting category:', error);
      return null;
    }
  };

  // Load all products (for default view)
  const loadAllProducts = async () => {
    setLoading(true);
    
    try {
      // Load from storage first
      const storedCategories = await AsyncStorage.getItem(STORAGE_KEYS.CATEGORIES);
      let categories: Category[] = [];
      
      if (storedCategories) {
        categories = JSON.parse(storedCategories);
      } else {
        // Fetch from API
        const response = await fetch(`${DOMAIN}/api/categories/`);
        const data: ApiResponse = await response.json();
        if (data.status && data.categories) {
          categories = data.categories.filter(cat => cat.status === 'active');
        }
      }
      
      // Collect all products from all categories
      const allProducts: Product[] = [];
      categories.forEach(category => {
        if (category.subcategories) {
          category.subcategories.forEach(subcategory => {
            if (subcategory.products && subcategory.products.length > 0) {
              allProducts.push(...subcategory.products);
            }
          });
        }
      });
      
      console.log('📦 Total products loaded:', allProducts.length);
      setProducts(allProducts);
      setCategoryName("All Products");
      
      navigation.setOptions({
        title: "All Products",
        headerTitle: "All Products"
      });
    } catch (error) {
      console.error('❌ Error loading all products:', error);
      Alert.alert('Error', 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  // Load filtered products (for quick filters like New, Popular, etc.)
  const loadFilteredProducts = async (filter: string) => {
    setLoading(true);
    
    try {
      // In a real app, you would make an API call to get filtered products
      // For now, load all products and filter based on some criteria
      const allProducts = await getAllProducts();
      
      // Simple filtering logic - you can expand this based on your requirements
      let filteredProducts = allProducts;
      
      switch(filter) {
        case 'new':
          // Sort by creation date, newest first
          filteredProducts = [...allProducts].sort((a, b) => 
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          ).slice(0, 20);
          break;
        case 'popular':
          // In a real app, filter by popularity
          filteredProducts = allProducts.slice(0, 20);
          break;
        case 'limited':
          // Filter limited edition products
          filteredProducts = allProducts.filter(p => p.compare_price && parseFloat(p.compare_price) > parseFloat(p.price));
          break;
        case 'trending':
          // Filter trending products
          filteredProducts = allProducts.slice(0, 20);
          break;
        default:
          filteredProducts = allProducts;
      }
      
      setProducts(filteredProducts);
      console.log(`🎯 Filtered products for ${filter}:`, filteredProducts.length);
    } catch (error) {
      console.error('❌ Error loading filtered products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get all products
  const getAllProducts = async (): Promise<Product[]> => {
    try {
      const storedCategories = await AsyncStorage.getItem(STORAGE_KEYS.CATEGORIES);
      let categories: Category[] = [];
      
      if (storedCategories) {
        categories = JSON.parse(storedCategories);
      } else {
        const response = await fetch(`${DOMAIN}/api/categories/`);
        const data: ApiResponse = await response.json();
        if (data.status && data.categories) {
          categories = data.categories.filter(cat => cat.status === 'active');
        }
      }
      
      const allProducts: Product[] = [];
      categories.forEach(category => {
        if (category.subcategories) {
          category.subcategories.forEach(subcategory => {
            if (subcategory.products && subcategory.products.length > 0) {
              allProducts.push(...subcategory.products);
            }
          });
        }
      });
      
      return allProducts;
    } catch (error) {
      console.error('Error getting all products:', error);
      return [];
    }
  };

  // Handle refresh
  const handleRefresh = async () => {
    setRefreshing(true);
    await loadAllProducts();
    setRefreshing(false);
  };

  // Get full image URL
const getImageUrl = (imagePath: string) => {
  if (!imagePath) {
    return 'https://via.placeholder.com/300x300';
  }

  // already full URL → just return
  if (imagePath.startsWith('http')) {
    return imagePath;
  }

  // always attach your fixed domain
  return `https://lal.aclothingstudio.com/${imagePath}`;
};

  // Render product item
  const renderProductItem = ({ item }: { item: Product }) => (
    <TouchableOpacity 
      style={styles.productCard}
      activeOpacity={0.8}
      onPress={() => {
        console.log('🛍️ Product pressed:', item.id, item.name);
        // Navigate to product detail screen
        // navigation.navigate('ProductDetail', { productId: item.id, product: item });
      }}
    >
      <Image 
        source={{ uri: getImageUrl(item.image) }} 
        style={styles.productImage}
        resizeMode="cover"
        onError={(e) => console.log(`❌ Failed to load image: ${item.image}`)}
      />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.productDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.priceContainer}>
          <Text style={styles.productPrice}>₹{item.price}</Text>
          {item.compare_price && (
            <Text style={styles.comparePrice}>₹{item.compare_price}</Text>
          )}
        </View>
        {item.sizes && item.sizes.length > 0 && (
          <View style={styles.sizeContainer}>
            {item.sizes.slice(0, 3).map(size => (
              <Text key={size.id} style={styles.sizeTag}>{size.name}</Text>
            ))}
            {item.sizes.length > 3 && (
              <Text style={styles.moreSizes}>+{item.sizes.length - 3}</Text>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#000" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {products.length > 0 ? (
        <FlatList
          data={products}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.productsList}
          numColumns={2}
          columnWrapperStyle={styles.productsRow}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          ListHeaderComponent={
            <Header/>
          }
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No products available</Text>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    marginTop: hp("2%"),
    fontSize: wp("4%"),
    color: "#666",
  },
  header: {
    paddingHorizontal: wp("5%"),
    paddingVertical: hp("1.5%"),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  productCount: {
    fontSize: wp("3.5%"),
    color: "#888",
    fontWeight: "500",
  },
  productsList: {
    paddingHorizontal: wp("2%"),
    paddingBottom: hp("2%"),
  },
  productsRow: {
    justifyContent: "space-between",
    paddingHorizontal: wp("2%"),
  },
  productCard: {
    width: (width - wp("8%")) / 2,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: hp("2%"),
    borderWidth: 1,
    borderColor: "#f0f0f0",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  productImage: {
    width: "100%",
    height: hp("22%"),
    backgroundColor: "#f8f8f8",
  },
  productInfo: {
    padding: wp("3%"),
  },
  productName: {
    fontSize: wp("3.8%"),
    fontWeight: "600",
    color: "#000",
    marginBottom: hp("0.5%"),
  },
  productDescription: {
    fontSize: wp("3%"),
    color: "#666",
    marginBottom: hp("0.5%"),
    lineHeight: 16,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("2%"),
    marginBottom: hp("0.5%"),
  },
  productPrice: {
    fontSize: wp("4%"),
    fontWeight: "700",
    color: "#000",
  },
  comparePrice: {
    fontSize: wp("3%"),
    color: "#999",
    textDecorationLine: "line-through",
  },
  sizeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: wp("1%"),
    marginTop: hp("0.5%"),
  },
  sizeTag: {
    fontSize: wp("2.5%"),
    color: "#666",
    backgroundColor: "#f5f5f5",
    paddingHorizontal: wp("1.5%"),
    paddingVertical: hp("0.3%"),
    borderRadius: 4,
  },
  moreSizes: {
    fontSize: wp("2.5%"),
    color: "#999",
    paddingHorizontal: wp("1%"),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: wp("10%"),
  },
  emptyText: {
    fontSize: wp("4.5%"),
    color: "#888",
    textAlign: "center",
    marginBottom: hp("2%"),
  },
  backButton: {
    backgroundColor: "#000",
    paddingVertical: hp("1.2%"),
    paddingHorizontal: wp("8%"),
    borderRadius: 25,
  },
  backButtonText: {
    color: "#fff",
    fontSize: wp("3.5%"),
    fontWeight: "600",
  },
});

export default CategoryScreen;