import React from 'react';
import { ScrollView, View } from 'react-native';

import { styles } from './styles';
import { SkillRow } from '../../components/SkillRow';
import { techSkills } from '../../utils/techskills';


export function TechSkillsScreen() {
  return (
    <ScrollView style={styles.container}>
      {techSkills.map((skill, index) => (
        <SkillRow key={index} title={skill.title} experience={skill.experience} description={skill.description}/>
      ))}
    </ScrollView>
  );
}