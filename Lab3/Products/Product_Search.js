import React, {useState} from 'react';

import {
  FlatList,
  Image,
  StyleSheet,
  View,
} from 'react-native';

import {
  Button,
  Card,
  Text,
  TextInput,
} from 'react-native-paper';

const Product_Search = () => {
  const [search, setSearch] = useState('iphone');
  const [products, setProducts] = useState([]);

  const searchProducts = () => {
    fetch('https://dummyjson.com/products/search?q=' + search)
      .then(response => response.json())
      .then(data => {
        setProducts(data.products);
      })
      .catch(error => {
        console.log(error);
      });
  };

  const renderProduct = ({item}) => {
    return (
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Text style={styles.productDetail}>Product Detail</Text>

          <Image
            source={{uri: item.thumbnail}}
            style={styles.productImage}
          />

          <View style={styles.productInformation}>
            <Text style={styles.title}>Title: {item.title}</Text>

            <Text style={styles.text}>
              Description: {item.description}
            </Text>

            <Text style={styles.text}>
              Price: ${item.price}
            </Text>

            <Text style={styles.text}>
              Discount: {item.discountPercentage}%
            </Text>

            <Text style={styles.text}>
              Rating: {item.rating} stars
            </Text>

            <Text style={styles.text}>
              Stock: {item.stock} units
            </Text>

            <Text style={styles.text}>
              Brand: {item.brand || 'N/A'}
            </Text>

            <Text style={styles.text}>
              Category: {item.category}
            </Text>
          </View>
        </Card.Content>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Search Products</Text>

      <TextInput
        mode="flat"
        value={search}
        onChangeText={setSearch}
        style={styles.input}
        underlineColor="transparent"
        activeUnderlineColor="transparent"
      />

      <Button
        mode="contained"
        onPress={searchProducts}
        style={styles.button}>
        SEARCH
      </Button>

      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  );
};

export default Product_Search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffaff',
  },

  screenTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666666',
    marginLeft: 4,
    marginTop: 6,
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#fffaff',
    height: 48,
    fontSize: 16,
  },

  button: {
    borderRadius: 0,
    marginBottom: 8,
  },

  card: {
    backgroundColor: '#fffaff',
    marginBottom: 8,
  },

  cardContent: {
    paddingHorizontal: 0,
    paddingTop: 0,
  },

  productDetail: {
    fontSize: 18,
    color: '#333333',
    marginLeft: 18,
    marginTop: 14,
    marginBottom: 20,
  },

  productImage: {
    width: '100%',
    height: 190,
    resizeMode: 'cover',
  },

  productInformation: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 16,
  },

  title: {
    fontSize: 30,
    color: '#777777',
  },

  text: {
    fontSize: 14,
    color: '#777777',
  },
});