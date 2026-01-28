import React, { JSX } from 'react';
import { View, Text} from 'react-native';
import { Button } from '../components';
import { styles } from './styles';

const AppNavigator = (): JSX.Element => {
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



export default AppNavigator;
