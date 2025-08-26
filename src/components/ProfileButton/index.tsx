import React from 'react';
import { Linking, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

interface ProfileButtonProps{
  title: string,
  url: string
}

export function ProfileButton({title, url}: ProfileButtonProps) {
  return (
    <TouchableOpacity style={styles.pressable} onPress={() => Linking.openURL(url)}>
        <Text style={styles.text}>
          {title}
        </Text>
    </TouchableOpacity>
  );
}