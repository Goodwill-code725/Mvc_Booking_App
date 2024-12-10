import { View, Text } from 'react-native'
import React from 'react'

const sampleimage = () => {
  const handleImagePick = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("Permission to access camera roll is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      selectionLimit: 0, // Set to 0 to allow multiple selections
    });

    if (!result.canceled) {
      setPictureUrl((prevImages) => [...prevImages, ...result.assets.map(asset => asset.uri)]);
    }
  };

  const removeImage = (uri) => {
    setPictureUrl(receiptImages.filter(image => image !== uri));
  };
  return (
    <View>
     
    </View>
  )
}

export default sampleimage