import React from 'react';
import { Image, View } from 'react-native';

import { styles } from './styles';

export function ProfilePhoto() {
  return (
    <View style={styles.container}>
        <Image
        style={styles.img}
            source={require('../../../assets/profile.jpeg')}
        />
    </View>
  );
}