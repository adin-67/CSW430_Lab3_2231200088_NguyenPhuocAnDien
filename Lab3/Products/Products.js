import React, {useEffect, useState} from 'react';

import {
  FlatList,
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

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(error => {
        console.log('Error fetching products:', error);
        setLoading(false);
      });
  }, []);

  const renderProduct = ({item}) => {
    return (
      <Card style={styles.card} mode="contained">
        <Card.Content style={styles.cardContent}>
          <Image
            source={{uri: item.thumbnail}}
            style={styles.productImage}
          />

          <View style={styles.productInformation}>
            <Text variant="titleMedium" style={styles.title}>
              Title: {item.title}
            </Text>

            <Text numberOfLines={3} style={styles.text}>
              Description: {item.description}
            </Text>

            <Text style={styles.text}>
              Price: {item.price}
            </Text>

            <Text style={styles.discount}>
              Discount: {item.discountPercentage} off
            </Text>

            <Text style={styles.text}>
              Rating: {item.rating}
            </Text>

            <Text style={styles.text}>
              Stock: {item.stock}
            </Text>

            <Text style={styles.text}>
              Brand: {item.brand || 'N/A'}
            </Text>

            <Text style={styles.text}>
              Category: {item.category}
            </Text>

            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                compact
                style={styles.button}
                labelStyle={styles.buttonLabel}
                onPress={() => {}}>
                Detail
              </Button>

              <Button
                mode="contained"
                compact
                style={styles.button}
                labelStyle={styles.buttonLabel}
                onPress={() => {}}>
                Add
              </Button>

              <Button
                mode="contained"
                compact
                style={styles.button}
                labelStyle={styles.buttonLabel}
                onPress={() => {}}>
                Delete
              </Button>
            </View>
          </View>
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
        <Text>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text variant="headlineLarge" style={styles.screenTitle}>
        Product List
      </Text>

      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Products;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffaff',
  },

  screenTitle: {
    fontWeight: 'bold',
    color: '#6d6a6d',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
    fontSize: 32,
  },

  list: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },

  card: {
    marginBottom: 14,
    backgroundColor: '#f5f5f5',
  },

  cardContent: {
    flexDirection: 'row',
    paddingVertical: 12,
  },

  productImage: {
    width: 105,
    height: 105,
    marginRight: 12,
    resizeMode: 'contain',
    backgroundColor: 'white',
  },

  productInformation: {
    flex: 1,
  },

  title: {
    fontWeight: 'bold',
    color: '#666666',
  },

  text: {
    color: '#777777',
  },

  discount: {
    color: 'green',
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 7,
  },

  button: {
    borderRadius: 2,
  },

  buttonLabel: {
    fontSize: 12,
    marginHorizontal: 8,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});