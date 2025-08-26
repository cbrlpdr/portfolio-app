import React from 'react';
import { View } from 'react-native';

import { styles } from './styles';
import { SkillRow } from '../../components/SkillRow';
import { techSkills } from '../../utils/techskills';


export function TechSkillsScreen() {
  return (
    <View style={styles.container}>
      {techSkills.map((skill) => (
        <SkillRow title={skill.title} />
      ))}
    </View>
  );
}