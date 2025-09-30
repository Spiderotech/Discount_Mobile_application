import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { Text, TouchableOpacity, View, SafeAreaView, ScrollView, StyleSheet, Image, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import adminAxios from '../utils/admin/axios';

const { width } = Dimensions.get('window');

const Homescreen = () => {
    const navigation = useNavigation();
    const [products, setProducts] = useState([]);
    const [offerProducts, setOfferProducts] = useState([]);

    // Fetch all products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await adminAxios.get('/allproductdata'); // Adjust this URL to your actual API endpoint
                setProducts(response.data.productdata);

            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };

        fetchProducts();
    }, []);
    return (
        <SafeAreaView style={styles.container}>
            <Header />

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.navContainer}>

                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Fashion')}>
                    <Text style={styles.navText}>Fashion</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Entertainment')}>
                    <Text style={styles.navText}>Entertainment & Lifestyle</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Technology')}>
                    <Text style={styles.navText}>Technology</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Personal')}>
                    <Text style={styles.navText}>Personal Care</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Learning')}>
                    <Text style={styles.navText}>Learning</Text>
                </TouchableOpacity>
            </ScrollView>




            {/* Offer Cards Section */}
            <ScrollView>
                {/* Welcome Card */}
                <View style={styles.welcomeCard}>
                    <Text style={styles.welcomeText}>Welcome </Text>
                    <Text style={styles.welcomeSubText}>Discover amazing offers from top brands.</Text>
                </View>



                <View style={styles.offerCardContainer}>
                    {products.map((product, index) => (
                        <TouchableOpacity key={index} style={styles.offerCard} onPress={() => navigation.navigate('Sellerproduct', { sellerId: product.sellerId._id })}>
                            <Text style={styles.offerTitle}>Offer</Text>
                            <Image
                                source={{ uri: product.image || '' }} // Ensure there's a valid image URL or provide a fallback
                                style={styles.offerImage}
                            />
                            <Text style={styles.offerDescription}>
                                {product.name ? product.name : 'No Name Available'} {/* Ensure a string is rendered */}
                            </Text>
                            <Text style={styles.offerDescription}>
                                {product.sellerId.name ? product.sellerId.name: 'No Description Available'} {/* Fallback for description */}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f4f4',
    },
    welcomeCard: {
        backgroundColor: '#FFA500',
        padding: 20,
        borderRadius: 10,
        margin: 16,
        alignItems: 'center',
    },
    welcomeText: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
    },
    welcomeSubText: {
        fontSize: 16,
        color: '#fff',
        marginTop: 10,
    },
    offerCardContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        padding: 16,
        
    },
    offerCard: {
        backgroundColor: '#fff',
        width: width * 0.45, // Adjust to fit two cards per row
        marginBottom: 16,
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 2,
    },
    offerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFA500',
        marginBottom: 10,
    },
    offerImage: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        marginBottom: 10,
    },
    offerDescription: {
        fontSize: 14,
        textAlign: 'center',
    },
    navContainer: {
        marginTop: 10,
        paddingHorizontal: 10,


    },
    navItem: {
        backgroundColor: '#f4f4f4',
        paddingVertical: 10,
        paddingHorizontal: 20,
        height: 40,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#d1d1d1',
        marginRight: 10,
        marginBottom: 10,
    },
    navText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFA500',
    },
});

export default Homescreen;
