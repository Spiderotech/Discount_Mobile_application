import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, StyleSheet, Dimensions, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeftIcon } from 'react-native-heroicons/outline'; // You can use any icon library
import userAxios from '../utils/user/axios'; // Assuming you have axios setup similarly for mobile

const { width } = Dimensions.get('window');

const Technologyscreen = () => {
  const [deals, setDeals] = useState([]); // State to hold deals data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const navigation = useNavigation(); // Access navigation

  // Fetch deals data from the API
  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const response = await userAxios.get('sellerdata-technology'); // API endpoint for technology sellers
        setDeals(response.data.sellerdata); // Assuming deals data is in response.data.sellerdata
        setLoading(false);
      } catch (err) {
        console.error("Error fetching deals:", err);
        setError("Failed to fetch deals");
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);

  // Render each deal item
  const renderSellerCard = ({ item }) => {
    const { seller } = item; // Destructure seller object
    return (
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Sellerproduct', { sellerId: seller._id })}>
        <Image source={{ uri: seller.bannerImage }} style={styles.image} />
        <Text style={styles.brand}>{seller.name}</Text>
        <Text style={styles.title}>{seller.description}</Text>
      </TouchableOpacity>
    );
  };

  // Show loading spinner
  if (loading) {
    return <View style={styles.loading}><ActivityIndicator size="large" color="#0000ff" /></View>;
  }

  // Show error message
  if (error) {
    return <View style={styles.error}><Text>{error}</Text></View>;
  }

  return (
    <View style={styles.container}>
      {/* Header with back button and title */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <ArrowLeftIcon size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Technology</Text>
      </View>

      {/* FlatList of deals */}
      <FlatList
        data={deals}
        renderItem={renderSellerCard}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    width: width * 0.45, // Adjusting width to fit two columns
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    marginBottom: 8,
  },
  brand: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  title: {
    fontSize: 14,
    textAlign: 'center',
    color: '#777',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Technologyscreen;
