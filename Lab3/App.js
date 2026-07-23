import React, {useState} from 'react';

import {
  StyleSheet,
  Text as RNText,
  View,
} from 'react-native';

import {
  BottomNavigation,
  MD2LightTheme,
  PaperProvider,
} from 'react-native-paper';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import Products from './Products/Products';
import Product_Add from './Products/Product_Add';
import Product_Search from './Products/Product_Search';
import Product_Detail from './Products/Product_Detail';

const theme = {
  ...MD2LightTheme,

  colors: {
    ...MD2LightTheme.colors,
    primary: '#6750a4',
    surface: '#f8f0fb',
    secondaryContainer: '#f0e6ff',
  },
};

const App = () => {
  const [index, setIndex] = useState(0);

  const [routes] = useState([
    {
      key: 'products',
      title: 'Products',
    },
    {
      key: 'add',
      title: 'Add',
    },
    {
      key: 'search',
      title: 'Search',
    },
    {
      key: 'detail',
      title: 'Detail',
    },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    products: Products,
    add: Product_Add,
    search: Product_Search,
    detail: Product_Detail,
  });

  const renderIcon = ({route}) => {
    if (route.key === 'products') {
      return <RNText style={styles.bombIcon}>💣</RNText>;
    }

    if (route.key === 'add') {
      return <RNText style={styles.bombIcon}>💣</RNText>;
    }

    if (route.key === 'search') {
      return <RNText style={styles.questionIcon}>?</RNText>;
    }

    if (route.key === 'detail') {
      return (
        <View style={styles.newIconBox}>
          <RNText style={styles.newIconText}>NEW</RNText>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <SafeAreaView style={styles.safeArea}>
          <BottomNavigation
            navigationState={{index, routes}}
            onIndexChange={setIndex}
            renderScene={renderScene}
            renderIcon={renderIcon}
            shifting={false}
            labeled
            compact={false}
            barStyle={styles.navigationBar}
            activeColor="#333333"
            inactiveColor="#333333"
            activeIndicatorStyle={styles.activeIndicator}
          />
        </SafeAreaView>
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f0fb',
  },

  navigationBar: {
    backgroundColor: '#f8f0fb',
    elevation: 0,
  },

  activeIndicator: {
    backgroundColor: '#f0e6ff',
    borderRadius: 28,
    height: 44,
    width: 72,
  },

  bombIcon: {
    fontSize: 27,
    lineHeight: 30,
  },

  questionIcon: {
    fontSize: 34,
    lineHeight: 34,
    color: '#222222',
  },

  newIconBox: {
    width: 26,
    height: 26,
    backgroundColor: '#85b8c2',
    borderWidth: 2,
    borderColor: '#5f8f99',
    justifyContent: 'center',
    alignItems: 'center',
  },

  newIconText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
  },
});