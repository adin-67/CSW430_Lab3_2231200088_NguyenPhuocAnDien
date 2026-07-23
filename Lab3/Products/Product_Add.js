import React, {useState} from 'react';

import {
  ScrollView,
  StyleSheet,
} from 'react-native';

import {
  Button,
  Snackbar,
  Text,
  TextInput,
} from 'react-native-paper';

const Product_Add = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [rating, setRating] = useState('');
  const [stock, setStock] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [images, setImages] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (title.trim() === '') {
      setMessage('Please enter title');
      return;
    }

    const newProduct = {
      title: title,
      description: description,
      price: Number(price),
      discountPercentage: Number(discountPercentage),
      rating: Number(rating),
      stock: Number(stock),
      brand: brand,
      category: category,
      images: images.split(',').map(image => image.trim()),
      thumbnail: images.split(',')[0]?.trim(),
    };

    setLoading(true);

    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newProduct),
    })
      .then(response => response.json())
      .then(data => {
        console.log('Added product:', data);
        setMessage('Add product successfully');

        setTitle('');
        setDescription('');
        setPrice('');
        setDiscountPercentage('');
        setRating('');
        setStock('');
        setBrand('');
        setCategory('');
        setImages('');
      })
      .catch(error => {
        console.log('Error adding product:', error);
        setMessage('Add product failed');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Add a Product</Text>

        <Text style={styles.label}>Title</Text>
        <TextInput
          mode="flat"
          dense
          placeholder="Enter title"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          contentStyle={styles.inputContent}
          underlineColor="#dddddd"
          activeUnderlineColor="#2196f3"
          cursorColor="#2196f3"
          selectionColor="#2196f3"
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          mode="flat"
          dense
          placeholder="Enter description"
          value={description}
          onChangeText={setDescription}
          style={styles.input}
          contentStyle={styles.inputContent}
          underlineColor="#dddddd"
          activeUnderlineColor="#2196f3"
          cursorColor="#2196f3"
          selectionColor="#2196f3"
        />

        <Text style={styles.label}>Price</Text>
        <TextInput
          mode="flat"
          dense
          placeholder="Enter price"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
          style={styles.input}
          contentStyle={styles.inputContent}
          underlineColor="#dddddd"
          activeUnderlineColor="#2196f3"
          cursorColor="#2196f3"
          selectionColor="#2196f3"
        />

        <Text style={styles.label}>Discount Percentage</Text>
        <TextInput
          mode="flat"
          dense
          placeholder="Enter discount percentage"
          value={discountPercentage}
          onChangeText={setDiscountPercentage}
          keyboardType="numeric"
          style={styles.input}
          contentStyle={styles.inputContent}
          underlineColor="#dddddd"
          activeUnderlineColor="#2196f3"
          cursorColor="#2196f3"
          selectionColor="#2196f3"
        />

        <Text style={styles.label}>Rating</Text>
        <TextInput
          mode="flat"
          dense
          placeholder="Enter rating"
          value={rating}
          onChangeText={setRating}
          keyboardType="numeric"
          style={styles.input}
          contentStyle={styles.inputContent}
          underlineColor="#dddddd"
          activeUnderlineColor="#2196f3"
          cursorColor="#2196f3"
          selectionColor="#2196f3"
        />

        <Text style={styles.label}>Stock</Text>
        <TextInput
          mode="flat"
          dense
          placeholder="Enter stock"
          value={stock}
          onChangeText={setStock}
          keyboardType="numeric"
          style={styles.input}
          contentStyle={styles.inputContent}
          underlineColor="#dddddd"
          activeUnderlineColor="#2196f3"
          cursorColor="#2196f3"
          selectionColor="#2196f3"
        />

        <Text style={styles.label}>Brand</Text>
        <TextInput
          mode="flat"
          dense
          placeholder="Enter brand"
          value={brand}
          onChangeText={setBrand}
          style={styles.input}
          contentStyle={styles.inputContent}
          underlineColor="#dddddd"
          activeUnderlineColor="#2196f3"
          cursorColor="#2196f3"
          selectionColor="#2196f3"
        />

        <Text style={styles.label}>Category</Text>
        <TextInput
          mode="flat"
          dense
          placeholder="Enter category"
          value={category}
          onChangeText={setCategory}
          style={styles.input}
          contentStyle={styles.inputContent}
          underlineColor="#dddddd"
          activeUnderlineColor="#2196f3"
          cursorColor="#2196f3"
          selectionColor="#2196f3"
        />

        <Text style={styles.label}>Images</Text>
        <TextInput
          mode="flat"
          dense
          placeholder="Enter images URL(s)"
          value={images}
          onChangeText={setImages}
          style={styles.input}
          contentStyle={styles.inputContent}
          underlineColor="#dddddd"
          activeUnderlineColor="#2196f3"
          cursorColor="#2196f3"
          selectionColor="#2196f3"
        />

        <Button
          mode="contained"
          onPress={handleSubmit}
          loading={loading}
          disabled={loading}
          style={styles.button}>
          SUBMIT
        </Button>
      </ScrollView>

      <Snackbar
        visible={message !== ''}
        onDismiss={() => setMessage('')}
        duration={2500}>
        {message}
      </Snackbar>
    </>
  );
};

export default Product_Add;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffaff',
  },

  content: {
    paddingBottom: 30,
  },

  title: {
    color: 'blue',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 4,
    marginTop: 6,
    marginBottom: 4,
  },

  label: {
    color: '#666666',
    fontWeight: 'bold',
    marginLeft: 4,
    marginTop: 4,
    marginBottom: 0,
  },

  input: {
    backgroundColor: '#fffaff',
    height: 46,
    fontSize: 14,
  },

  inputContent: {
    paddingHorizontal: 4,
  },

  button: {
    borderRadius: 0,
    marginTop: 8,
  },
});