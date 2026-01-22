import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../components';

const AppNavigator = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Boilerplate is ready 🚀</Text>

      <Button
        title="Test Button"
        onPress={() => {
          console.log('Button pressed');
        }}
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  button: {
    marginTop: 16,
  },
});

export default AppNavigator;
