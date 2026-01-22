import React from 'react';
import { StyleSheet } from 'react-native';
import { Button } from '../components';
import { Alert } from 'react-native';

const HomeScreen = () => {
  return (
     <Button
      title="Press me"
      onPress={() => {
        Alert.alert('Success', 'Button pressed');
      }}
      style={styles.button}
    />
  );
};

const styles = StyleSheet.create({
  button: {
    margin: 20,
  },
});

export default HomeScreen;
