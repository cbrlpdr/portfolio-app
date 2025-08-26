import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { styles } from './styles';

interface SkillRowProps{
  title: String,
  description: String,
  experience?: String,
  profience?: String,
}

export function SkillRow({title, experience, description, profience}: SkillRowProps) {
  const [isHidden, setIsHidden] = useState(true);
  return (
    <Pressable onPress={() => {setIsHidden(!isHidden)}} style={isHidden? styles.container : styles.containerOpen}>
      <Text style={styles.text}>
        {title}
      </Text>
      <Text style={isHidden || !experience ? styles.hidden : styles.experience}>
        {experience}
      </Text>
      <Text style={isHidden || ! profience? styles.hidden : styles.experience}>
        {profience}
      </Text>
      <Text style={isHidden? styles.hidden : styles.description}>
        {description}
      </Text>
    </Pressable>
  );
}