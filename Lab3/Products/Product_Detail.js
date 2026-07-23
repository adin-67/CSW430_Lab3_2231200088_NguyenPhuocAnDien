import React, {useEffect, useState} from 'react';

import {
  Image,
  StyleSheet,
  View,
} from 'react-native';

import {
  ActivityIndicator,
  Button,
  Card,
  Text,
} from 'react-native-paper';

const Product_Detail = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products/search?q=iphone')
      .then(response => response.json())
      .then(data => {
        setProduct(data.products[0]);
        setLoading(false);
      })
      .catch(error => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
        <Text>Loading...</Text>
      </View>
    );
  }

  if (product === null) {
    return (
      <View style={styles.loading}>
        <Text>No product found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Product Detail</Text>

      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Image
            source={{uri: product.thumbnail}}
            style={styles.productImage}
          />

          <View style={styles.productInformation}>
            <Text style={styles.title}>Title: {product.title}</Text>

            <Text style={styles.text} numberOfLines={2}>
              Description: {product.description}
            </Text>

            <Text style={styles.text}>
              Price: ${product.price}
            </Text>

            <Text style={styles.text}>
              Discount: {product.discountPercentage}%
            </Text>

            <Text style={styles.text}>
              Rating: {product.rating} stars
            </Text>

            <Text style={styles.text}>
              Stock: {product.stock} units
            </Text>

            <Text style={styles.text}>
              Brand: {product.brand || 'N/A'}
            </Text>

            <Text style={styles.text}>
              Category: {product.category}
            </Text>
          </View>
        </Card.Content>

        <Card.Actions style={styles.actions}>
          <Button
            mode="contained"
            buttonColor="#6750a4"
            textColor="white"
            style={styles.actionButton}
            onPress={() => {}}>
            Delete
          </Button>

          <Button
            mode="contained"
            buttonColor="#6750a4"
            textColor="white"
            style={styles.actionButton}
            onPress={() => {}}>
            Cancel
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
};

export default Product_Detail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffaff',
  },

  screenTitle: {
    fontSize: 18,
    color: '#333333',
    marginLeft: 18,
    marginTop: 18,
    marginBottom: 22,
  },

  card: {
    backgroundColor: '#fffaff',
    borderRadius: 8,
  },

  cardContent: {
    paddingHorizontal: 0,
    paddingTop: 0,
    paddingBottom: 0,
  },

  productImage: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
    backgroundColor: '#eeeeee',
  },

  productInformation: {
    paddingHorizontal: 18,
    paddingTop: 8,
  },

  title: {
    fontSize: 30,
    color: '#333333',
    marginBottom: 4,
  },

  text: {
    fontSize: 14,
    color: '#333333',
  },

  actions: {
    justifyContent: 'flex-end',
    paddingRight: 10,
    paddingBottom: 10,
    paddingTop: 10,
  },

  actionButton: {
    borderRadius: 20,
    width: 100,
    marginLeft: 8,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});