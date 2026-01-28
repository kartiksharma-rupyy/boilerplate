import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  PressableProps,
  ViewStyle,
} from 'react-native';

type ButtonProps = PressableProps & {
  title: string;
};

const Button: React.FC<ButtonProps> = ({ title, style, ...props }) => {
  return (
    <Pressable
      {...props}
      style={(state) => [
        styles.button,
        typeof style === 'function' ? style(state) : style,
      ]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    backgroundColor: '#2563eb',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Button;
