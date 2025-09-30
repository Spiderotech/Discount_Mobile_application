import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView, } from 'react-native';
import { ArrowLeftIcon } from 'react-native-heroicons/outline';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const VirtualCardScreen = () => {
  const [interestedInCard, setInterestedInCard] = useState(null);
  const navigation = useNavigation(); 

  // Replace userData with actual data or state
  const userData = {
    cardOption: true, // Change to `true` to test the conditional rendering
    displayName: 'John Doe', // Ensure the presence of the displayName or handle undefined
  };

  const handleCardInterest = (interest: string | React.SetStateAction<null>) => {
    setInterestedInCard(interest);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
          <View className="flex-row items-center p-4 bg-white shadow-md">
        <TouchableOpacity onPress={() => navigation.goBack()}>
        <ArrowLeftIcon size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold ml-4">Virtual Card</Text>
      </View>
      <ScrollView className="mx-4">
        

        <View className="relative m-auto h-48 w-80 rounded-xl bg-gray-400 text-white shadow-2xl transition-transform sm:h-56 sm:w-96 sm:hover:scale-110">
          <View className="absolute top-4 w-full px-8">
            <View className="flex-row justify-between">
              <View>
                <Text className="font-light">Name</Text>
                <Text className="font-medium tracking-widest">{userData.displayName || 'Unknown User'}</Text>
              </View>
            </View>

            <View className="pt-1">
              <Text className="font-light">Card Number</Text>
              <Text className="tracking-wider font-medium">4312 567 7890 7864</Text>
            </View>

            <View className="pt-4 pr-6">
              <View className="flex-row justify-between">
                <View>
                  <Text className="text-xs font-light">Valid From</Text>
                  <Text className="text-base font-medium tracking-widest">11/15</Text>
                </View>
                <View>
                  <Text className="text-xs font-light">Expiry</Text>
                  <Text className="text-base font-medium tracking-widest">03/25</Text>
                </View>
                <View>
                  <Text className="text-xs font-light">CVV</Text>
                  <Text className="tracking-wider text-sm font-bold">521</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {userData?.cardOption === true ? (
          <View className="my-10 space-y-16 text-center">
            <Text className="text-2xl font-semibold">Virtual Card Coming Soon!</Text>
            <Text className="text-gray-600 mt-2">Stay tuned for updates on our virtual card feature.</Text>
          </View>
        ) : (
          <View className="my-10 space-y-16">
            <View className="text-center mt-8">
              <Text className="text-2xl font-semibold text-center">Are you interested in the Virtual Card?</Text>
              <Text className="text-gray-600 mt-2">Let us know if you're interested in getting a virtual card.</Text>
              <View className="flex-row justify-center gap-4 mt-4">
                <TouchableOpacity
                  onPress={() => handleCardInterest('yes')}
                  className="bg-blue-600 text-white py-2 px-4 rounded-md"
                >
                  <Text className="text-white">Yes, I'm interested</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleCardInterest('no')}
                  className="bg-gray-400 text-white py-2 px-4 rounded-md"
                >
                  <Text className="text-white">No, thanks</Text>
                </TouchableOpacity>
              </View>
            </View>

            {interestedInCard && (
              <View className="mt-6 text-center">
                {interestedInCard === 'yes' ? (
                  <Text className="text-lg text-green-600">Thank you for your interest! We'll reach out to you soon.</Text>
                ) : (
                  <Text className="text-lg text-red-600">No problem! You can always apply for the virtual card later.</Text>
                )}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default VirtualCardScreen;
