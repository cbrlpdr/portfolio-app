import React from 'react';
import { ScrollView, View } from 'react-native';

import { styles } from './styles';
import { SkillRow } from '../../components/SkillRow';
import { softSkills } from '../../utils/softskills';


export function SoftSkillsScreen() {
  return (
    <ScrollView style={styles.container}>
      {softSkills.map((skill, index) => (
        <SkillRow key={index} title={skill.title} description={skill.description}/>
      ))}
    </ScrollView>
  );
}