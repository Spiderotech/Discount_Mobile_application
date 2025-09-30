import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, ActivityIndicator } from 'react-native';
import { MagnifyingGlassIcon, ArrowLeftIcon } from 'react-native-heroicons/outline';
import { useNavigation } from '@react-navigation/native';
import adminAxios from '../utils/admin/axios';

const Searchscreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [sellers, setSellers] = useState([]); // Initialize as an empty array
  const [filteredSellers, setFilteredSellers] = useState([]); // Same here
  const [loading, setLoading] = useState(false); // Change loading to false by default

  // Handle search input
  const handleSearch = async (text) => {
    setSearchQuery(text);

    if (text.length > 0) {
      setLoading(true);
      try {
        // Fetch sellers based on the search query
        const response = await adminAxios.get('allsellerdata');
        const filtered = response.data.sellerdata.filter(item =>
          item.seller.name && item.seller.name.toLowerCase().includes(text.toLowerCase())
        );
        setFilteredSellers(filtered);
      } catch (error) {
        console.error('Error fetching sellers:', error);
      } finally {
        setLoading(false);
      }
    } else {
      setFilteredSellers([]);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Header with Back and Search */}
      <View className="flex-row items-center p-4 border-b border-gray-200">
        <TouchableOpacity className="mr-4" onPress={() => navigation.goBack()}>
          <ArrowLeftIcon size={24} color="black" />
        </TouchableOpacity>
        <TextInput
          className="flex-1 py-2 px-4 text-gray-500"
          placeholder="Search brands"
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>

      {/* Show sellers only if searchQuery is not empty */}
      {searchQuery.length > 0 && (
        <>
          {loading ? (
            <View className="flex-1 justify-center items-center">
              <ActivityIndicator size="large" color="#000" />
            </View>
          ) : (
            <View className="p-4">
              {/* Seller List */}
              {filteredSellers.length > 0 ? (
                filteredSellers.map((item) => (
                  <TouchableOpacity
                    key={item.seller.id}
                    className="mb-4 p-4 bg-gray-100 rounded-lg"
                    onPress={() => navigation.navigate('Sellerproduct', { sellerId: item.seller._id })}
                  >
                    <Image source={{ uri: item.seller.logo }} className="h-20 w-full rounded-lg" />
                    <Text className="font-bold mt-2">{item.seller.name}</Text>
                    <Text className="text-gray-600">{item.seller.description}</Text>
                  </TouchableOpacity>
                ))
              ) : (
                <Text className="text-gray-500 text-center">No sellers found</Text>
              )}

            </View>
          )}
        </>
      )}

      {/* Categories Section */}
      <View className="p-4">
        <Text className="text-xl font-bold mb-4">Categories</Text>
        <View className="grid grid-cols-2 gap-4">
          <TouchableOpacity className="bg-pink-200 p-4 rounded-lg" onPress={() => navigation.navigate('Entertainment')}>
            <Image source={{ uri: 'https://images.unidays.world/i/self-serve/content/offer36628fdb-c30d-4fdf-8ae6-0c7b7dd5d667?h=450&format=webp' }} className="h-20 w-full rounded-lg" />
            <Text className="font-bold mt-2">Entertainment & Lifestyle</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-yellow-200 p-4 rounded-lg" onPress={() => navigation.navigate('Fashion')}>
            <Image source={{ uri: 'https://images.unidays.world/i/self-serve/content/offerf8437dee-f34e-4c0a-a175-d388e476d28e?h=450&format=webp' }} className="h-20 w-full rounded-lg" />
            <Text className="font-bold mt-2">Fashion</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-blue-100 p-4 rounded-lg" onPress={() => navigation.navigate('Technology')}>
            <Image source={{ uri: 'https://images.unidays.world/i/perks/native/twoxone/68da695b-0709-4bdf-bda0-428d8422b949?format=webp&w=578&h=458' }} className="h-20 w-full rounded-lg" />
            <Text className="font-bold mt-2">Technology</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-lime-200 p-4 rounded-lg" onPress={() => navigation.navigate('Personal')}>
            <Image source={{ uri: 'https://images.unidays.world/i/perks/native/twoxone/de2a6f48-a012-4a39-8510-c355b172e755?format=webp&w=578&h=458' }} className="h-20 w-full rounded-lg" />
            <Text className="font-bold mt-2">Personal Care</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-lime-200 p-4 rounded-lg" onPress={() => navigation.navigate('Learning')}>
            <Image source={{ uri: 'https://images.unidays.world/i/perks/native/twoxone/68da695b-0709-4bdf-bda0-428d8422b949?format=webp&w=578&h=458' }} className="h-20 w-full rounded-lg" />
            <Text className="font-bold mt-2">Learning</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default Searchscreen;
