import React, { JSX } from 'react';
import { Button } from '../components';
import { Alert } from 'react-native';
import { styles } from './styles';

const HomeScreen = (): JSX.Element => {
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



export default HomeScreen;

