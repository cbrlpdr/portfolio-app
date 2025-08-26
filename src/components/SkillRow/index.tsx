import React from 'react';
import { Text, View } from 'react-native';

import { styles } from './styles';

interface SkillRowProps{
  title: String,
}

export function SkillRow({title}: SkillRowProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {title}
      </Text>
    </View>
  );
}