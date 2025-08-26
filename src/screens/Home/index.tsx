import React from 'react';
import { Button, Text, View } from 'react-native';

import { styles } from './styles';
import { ProfilePhoto } from '../../components/ProfilePhoto/ProfilePhoto';
import { ProfileButton } from '../../components/ProfileButton';

export function HomeScreen() {
  return (
    <View style={styles.container}>
        <ProfilePhoto />
        <Text
        style={styles.name}
        >Pedro Cabral</Text>
        <ProfileButton 
          title='LinkedIn'
          url='https://www.linkedin.com/in/cbrl'
        />
        <ProfileButton 
          title='GitHub'
          url='https://github.com/cbrlpdr'
        />
        <ProfileButton 
          title='E-mail'
          url='mailto:cbrl.pdr@gmail.com'
        />
    </View>
  );
}