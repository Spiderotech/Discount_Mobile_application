import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Modal, ActivityIndicator, Alert, Linking } from 'react-native';
import { HeartIcon, ShareIcon, XMarkIcon } from 'react-native-heroicons/outline';
import { useNavigation, useRoute } from '@react-navigation/native'; // To get the route params
import Clipboard from '@react-native-clipboard/clipboard'; // Import Clipboard API
import userAxios from '../utils/user/axios'; // Assuming you have axios setup for API requests

const { width } = Dimensions.get('window');

const SellerProductScreen = () => {
    const navigation = useNavigation(); // Access navigation
    const route = useRoute(); // Get the route to access the passed seller ID
    const { sellerId } = route.params; // Get sellerId from route params

    console.log(sellerId); 
    

    const [modalVisible, setModalVisible] = useState(false); // State for modal visibility
    const [selectedProduct, setSelectedProduct] = useState(null); // State to hold the selected product details
    const [sellerDetails, setSellerDetails] = useState(null); // State to hold seller details
    const [products, setProducts] = useState([]); // State to hold product list
    const [loading, setLoading] = useState(true); // Loading state for API call
    const [error, setError] = useState(null); // Error state for API call

    useEffect(() => {
        const fetchSellerDetails = async () => {
            try {
                const response = await userAxios.get('/serller-products?id=' + sellerId); // Replace with your API endpoint
                setSellerDetails(response.data.sellerproductdata.seller);
                setProducts(response.data.sellerproductdata.products); // Assuming products are in the response
                setLoading(false);
            } catch (err) {
                console.error("Error fetching seller details:", err);
                setError("Failed to fetch seller details");
                setLoading(false);
            }
        };

        fetchSellerDetails();
    }, [sellerId]);

    const handleGetNow = (product) => {
        setSelectedProduct(product); // Set the selected product details
        setModalVisible(true); // Open the modal
    };

    // Copy promo code to clipboard
    const copyToClipboard = () => {
        Clipboard.setString(selectedProduct.promocode);
        Alert.alert('Copied', 'Promo code copied to clipboard!');
    };

    // Handle product redirection
    const handleRedirect = () => {
        Linking.canOpenURL(selectedProduct.redirectionUrl).then(supported => {
            if (supported) {
                Linking.openURL(selectedProduct.redirectionUrl);
            } else {
                Alert.alert('Error', 'Unable to open link.');
            }
        });
    };

    // Show loading spinner
    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    // Show error message
    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Text>{error}</Text>
            </View>
        );
    }

    // Split products into two arrays: first 4 and the rest
    const firstFourProducts = products.slice(0, 3);
    const remainingProducts = products.slice(3);

    return (
        <ScrollView style={styles.container}>
            {/* Banner Image Section */}
            <View style={styles.bannerContainer}>
                <Image
                    source={{ uri: sellerDetails?.bannerImage }} // Replace with seller's banner image from API
                    style={styles.bannerImage}
                />
                <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
                    <XMarkIcon size={24} color="white" />
                </TouchableOpacity>
            </View>

            {/* Header section with logo and name */}
            <View style={styles.header}>
                <Image
                    source={{ uri: sellerDetails?.logo }} // Replace with seller logo URL from API
                    style={styles.logo}
                />
                <Text style={styles.sellerName}>{sellerDetails?.name}</Text>
                <View style={styles.headerIcons}>
                    <TouchableOpacity>
                        <HeartIcon size={24} color="black" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconSpacing}>
                        <ShareIcon size={24} color="black" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* First 4 Products in Horizontal Scroll */}
            <View style={styles.benefitsSection}>
                <Text style={styles.benefitsTitle}>Products</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {products.map((product) => (
                        <View key={product.id} style={styles.offerCard}>
                        <Text style={styles.offerTitle}>{product.name}</Text>
                        
                        <View style={styles.descriptionContainer}>
                            <Text style={styles.offerDescription} numberOfLines={2}>
                                {product.description}
                            </Text>
                        </View>
                        
                        <TouchableOpacity
                            style={styles.getNowButton}
                            onPress={() => handleGetNow(product)}
                        >
                            <Text style={styles.getNowButtonText}>Get now</Text>
                        </TouchableOpacity>
                    </View>
                    
                    ))}
                </ScrollView>
            </View>

            {/* Remaining Products in Vertical Layout */}
            {products.map((product, index) => (
                <View key={index} style={styles.detailOfferSection}>
                    <Text style={styles.detailOfferTitle}>{product.title}</Text>
                    <Text style={styles.detailOfferDescription}>{product.description}</Text>
                    <TouchableOpacity style={styles.getNowButton1} onPress={() => handleGetNow(product)}>
                        <Text style={styles.getNowButtonText}>Get now</Text>
                    </TouchableOpacity>
                    <Image
                        source={{ uri: product.image }}
                        style={styles.productImage}
                    />
                </View>
            ))}

            {/* Modal for product details */}
            {selectedProduct && (
                <Modal
                    transparent={true}
                    animationType="slide"
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View style={styles.modalBackground}>
                        <View style={styles.modalContainer}>
                            {/* Close Button */}
                            <TouchableOpacity style={styles.modalCloseButton} onPress={() => setModalVisible(false)}>
                                <XMarkIcon size={24} color="black" />
                            </TouchableOpacity>

                            {/* Product Image */}
                            <Image
                                source={{ uri: selectedProduct.image }}
                                style={styles.modalProductImage}
                            />

                            {/* Promo Code */}
                            <Text style={styles.modalPromoCodeTitle}>Promo Code</Text>
                            <TouchableOpacity onPress={copyToClipboard} style={styles.copyButton}>
                                <Text style={styles.modalPromoCode}>{selectedProduct.promocode}</Text>
                                <Text style={styles.copyButtonText}>Copy Code</Text>
                            </TouchableOpacity>

                            {/* Product Description */}
                            <Text style={styles.modalProductDescription}>{selectedProduct.description}</Text>

                            {/* Redirect Button */}
                            <TouchableOpacity onPress={handleRedirect} style={styles.redirectButton}>
                                <Text style={styles.redirectButtonText}>Go to Product</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    bannerContainer: {
        position: 'relative',
    },
    bannerImage: {
        width: '100%',
        height: 200,
    },
    closeButton: {
        position: 'absolute',
        top: 16,
        left: 16,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 12,
        padding: 8,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        marginTop: -40, // Adjusts to overlap with banner image
    },
    logo: {
        width: 60,
        height: 60,
        backgroundColor: 'white',
        borderRadius: 25,
    },
    sellerName: {
        fontSize: 24,
        fontWeight: 'bold',
        marginLeft: 10,
        marginTop: 20,
    },
    headerIcons: {
        flexDirection: 'row',
        marginLeft: 'auto',
        marginTop: 20,
    },
    iconSpacing: {
        marginLeft: 16,
    },
    benefitsSection: {
        padding: 16,
    },
    benefitsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    offerCard: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 16,
        width: width * 0.4, // Adjust the card width
        marginRight: 16, // Spacing between the cards
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 2,
        marginBottom: 5,
        flexDirection: 'column', // Ensure items are stacked vertically
        justifyContent: 'space-between', // Ensure the button is at the bottom
    },
    offerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFA500',
        marginBottom: 8,
    },
    descriptionContainer: {
        flexGrow: 1, // Ensure the description takes available space
        marginBottom: 16, // Space between description and button
    },
    offerDescription: {
        fontSize: 14,
    },
    getNowButton: {
        backgroundColor: '#FFA500',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
        alignSelf: 'center', // Center the button horizontally
        marginTop: 'auto', // Ensure it sticks to the bottom
    },
    getNowButton1: {
        backgroundColor: '#FFA500',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
        
    },
    getNowButtonText: {
        color: '#fff',
        textAlign: 'center',
    },
    
    detailOfferSection: {
        padding: 16,
        backgroundColor: '#f5f5f5',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: 16,
    },
    detailOfferTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    detailOfferDescription: {
        fontSize: 14,
        marginBottom: 16,
    },
    productImage: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        marginTop: 16,
    },
    modalBackground: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContainer: {
        width: '80%',
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        alignItems: 'center',
    },
    modalCloseButton: {
        alignSelf: 'flex-end',
        padding: 8,
    },
    modalProductImage: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        marginBottom: 16,
    },
    modalPromoCodeTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    modalPromoCode: {
        fontSize: 18,
        color: '#FFA500',
        fontWeight: 'bold',
        marginBottom: 16,
    },
    copyButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    copyButtonText: {
        fontSize: 14,
        color: '#FFA500',
        marginLeft: 10,
        marginBottom: 16,
    },
    modalProductDescription: {
        fontSize: 14,
        textAlign: 'center',
    },
    redirectButton: {
        backgroundColor: '#FFA500',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
        marginTop: 16,
    },
    redirectButtonText: {
        color: '#fff',
        textAlign: 'center',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default SellerProductScreen;
