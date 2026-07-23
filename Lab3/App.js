import React from 'react';

import {
  MD2LightTheme,
  PaperProvider,
} from 'react-native-paper';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import Product_Search from './Products/Product_Search';

const theme = {
  ...MD2LightTheme,

  colors: {
    ...MD2LightTheme.colors,
    primary: '#2196f3',
  },
};

const App = () => {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <SafeAreaView style={{flex: 1}}>
          <Product_Search />
        </SafeAreaView>
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export default App;