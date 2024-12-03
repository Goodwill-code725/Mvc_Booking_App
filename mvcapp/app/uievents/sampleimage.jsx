import React, { useState, useEffect } from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import Constants from 'expo-constants';

const SampleImageScreen = () => {
  const [imageUrls, setImageUrls] = useState([]);
  const { apiUrl } = Constants.expoConfig.extra; // Assuming you store the base API URL in Constants

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch(`${apiUrl}/api/images`); // Replace with your endpoint
        const data = await response.json();

        // Process image paths into full URLs
        const formattedData = data.map((item) => ({
          ...item,
          url: `${apiUrl}/${item.path.replace(/\\/g, '/')}`, // Replace backslashes
        }));

        setImageUrls(formattedData);
      } catch (error) {
        console.error('Error fetching image URLs:', error);
      }
    };

    fetchImages();
  }, []);

  const renderImage = ({ item }) => (
    <View style={styles.imageContainer}>
      <Image source={{ uri: item.url }} style={styles.image} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Image Gallery</Text>
      <FlatList
        data={imageUrls}
        renderItem={renderImage}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  imageContainer: {
    flex: 1,
    margin: 5,
    alignItems: 'center',
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
});

export default SampleImageScreen;
